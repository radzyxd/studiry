import { randomUUID } from "node:crypto";
import { DatabaseSync } from "node:sqlite";
import { test, expect } from "@playwright/test";
import { openDatabase } from "../database";
import { DesktopService } from "../service";
import type { Command, Subject, Workspace } from "../contract";

const subjects: Subject[] = [
  { name: "Математика", goals: ["progress", "oge"], note: "Алгебра" },
  { name: "Физика", goals: ["olympiad"], note: "" },
];
const credentials = (name: string) => ({ email: name + "@example.test", name, password: randomUUID() });
const profile = { kind: "solo", teamName: "Альфа", subjects } as const;

async function workspace(service: DesktopService, input: Command): Promise<Workspace> {
  const reply = await service.request(input);
  if (!reply.ok) throw new Error(reply.error);
  if (reply.state.status !== "member") throw new Error("Expected a signed-in workspace");
  return reply.state;
}

test("SQLite first run, failed registration, safe retry and reopening populated data", async ({}, info) => {
  const path = info.outputPath("accounts.sqlite");
  const db = openDatabase(path);
  const a = credentials("a");
  const app = new DesktopService(db);
  const register = { action: "register", ...a, profile };
  const counts = () => ["team", "account", "entry"].map(table => db.prepare("SELECT count(*) n FROM " + table).get()?.n);
  expect(counts()).toEqual([0, 0, 0]);
  expect((await app.request({ ...register, role: "admin" })).ok).toBe(false);
  for (const invalid of [
    { ...profile, subjects: [] }, { ...profile, subjects: [...subjects, { ...subjects[0], name: " МАТЕМАТИКА " }] },
    { kind: "join", subjects, code: "ABCD-EFGH-JKLM" },
    { kind: "join", subjects, code: "ABCD-EFGH-JKLM", role: "admin" },
    { kind: "business", teamName: "Школа", direction: "", subjects },
  ]) expect((await app.request({ ...register, profile: invalid })).ok).toBe(false);
  expect(counts()).toEqual([0, 0, 0]);
  db.exec("CREATE TEMP TRIGGER fail_account BEFORE INSERT ON account BEGIN SELECT RAISE(ABORT, 'fixture'); END");
  expect((await app.request(register)).ok).toBe(false);
  expect(counts()).toEqual([0, 0, 0]);
  db.exec("DROP TRIGGER fail_account");

  const first = await workspace(app, { action: "register", ...a, profile });
  expect(first.team.code).toMatch(/^[A-HJ-NP-Z2-9]{12}$/);
  expect(first.me).toMatchObject({ role: "admin", kind: "tutor", subjects });
  expect(counts()).toEqual([1, 1, 0]);
  await app.request({ action: "signOut" });
  expect((await app.request({ ...register, email: a.email.toUpperCase() })).ok).toBe(false);
  expect(counts()).toEqual([1, 1, 0]);
  const before = db.prepare("SELECT * FROM account").get();
  expect(before?.digest).toHaveLength(64);
  expect(before?.salt).toHaveLength(16);
  expect(JSON.stringify(before)).not.toContain(a.password);
  db.close();

  const reopened = openDatabase(path);
  expect(reopened.prepare("SELECT * FROM account").get()).toEqual(before);
  expect(reopened.prepare("PRAGMA foreign_key_check").all()).toEqual([]);
  expect(reopened.prepare("PRAGMA integrity_check").get()?.integrity_check).toBe("ok");
  const login = new DesktopService(reopened);
  expect(await login.request({ action: "open" })).toEqual({ ok: true, state: { status: "guest", hasUsers: true } });
  expect((await login.request({ action: "signIn", email: a.email, password: randomUUID() })).ok).toBe(false);
  expect(await workspace(login, { action: "signIn", email: a.email.toUpperCase(), password: a.password })).toEqual(first);
  reopened.close();
});

test("Existing unknown databases remain untouched", ({}, info) => {
  const path = info.outputPath("future.sqlite");
  const db = new DatabaseSync(path);
  db.exec("PRAGMA user_version=2; CREATE TABLE future(id INTEGER); INSERT INTO future VALUES(99)");
  db.close();
  expect(() => openDatabase(path)).toThrow("Unrecognized desktop database");
  const check = new DatabaseSync(path, { readOnly: true });
  expect(check.prepare("SELECT id FROM future").get()?.id).toBe(99);
  expect(check.prepare("PRAGMA user_version").get()?.user_version).toBe(2);
  check.close();
});

test("Server assigns roles and scopes roster, invitation, writes and finance by session", async () => {
  const db = openDatabase(":memory:");
  const owner = new DesktopService(db);
  const tutor = new DesktopService(db);
  const other = new DesktopService(db);
  const a = credentials("owner");
  const b = credentials("tutor");
  const c = credentials("other");
  const admin = await workspace(owner, {
    action: "register", ...a, profile: { kind: "business", teamName: "Школа", direction: "Языки", subjects: [] },
  });
  const code = admin.team.code!;
  expect(admin.me).toMatchObject({ role: "admin", kind: "business", subjects: [] });
  expect(await tutor.request({ action: "checkInvite", code: code.toLowerCase() })).toMatchObject({
    ok: true, state: { status: "guest", inviteName: "Школа" },
  });
  const member = await workspace(tutor, { action: "register", ...b, profile: { kind: "join", code, subjects } });
  expect(member.me.role).toBe("tutor");
  expect(member.members.map(m => m.name)).toEqual([a.name, b.name]);
  expect(member.team).not.toHaveProperty("code");
  expect(JSON.stringify(member)).not.toContain(a.email);
  const outside = await workspace(other, { action: "register", ...c, profile });
  expect(outside.members).toHaveLength(1);
  expect(outside.team.code).not.toBe(code);
  const rename = { action: "renameTeam", name: "Новое название" } as const;
  expect((await tutor.request(rename)).ok).toBe(false);
  expect((await workspace(owner, { action: "open" })).team.name).toBe("Школа");
  expect((await workspace(owner, rename)).team.name).toBe(rename.name);
  expect((await workspace(tutor, { action: "open" })).team.name).toBe(rename.name);
  expect((await workspace(other, { action: "open" })).team.name).toBe(profile.teamName);
  expect((await tutor.request({ action: "saveSubjects", subjects: [] })).ok).toBe(false);
  expect((await workspace(owner, { action: "saveSubjects", subjects })).me.subjects).toEqual(subjects);

  const peer = new DesktopService(db);
  const astronomy: Subject[] = [{ name: "Астрономия", goals: ["homework"], note: "Звёздные карты" }];
  const colleague = await workspace(peer, {
    action: "register", ...credentials("peer"),
    profile: { kind: "join", code, subjects: astronomy },
  });
  expect(colleague.members.slice(0, 2)).toEqual([
    { name: a.name, role: "admin" }, { name: b.name, role: "tutor" },
  ]);
  expect(colleague.me.subjects).toEqual(astronomy);
  expect(JSON.stringify(colleague)).not.toContain("Алгебра");
  const tutorView = await workspace(tutor, { action: "open" });
  expect(tutorView.members[2]).toEqual({ name: "peer", role: "tutor" });
  expect(JSON.stringify(tutorView)).not.toContain("Звёздные карты");
  expect((await workspace(owner, { action: "open" })).members[2]).toMatchObject({ subjects: astronomy });

  const expense = { action: "addEntry", type: "expense", id: randomUUID(), day: "2026-02-28",
    description: "Пособия", amount: "12,34" } as const;
  for (const invalid of [
    { amount: "-1" }, { amount: "1.321" }, { amount: "1e2" }, { amount: "0" },
    { amount: "1000000000" }, { day: "2026-02-29" }, { authorId: member.me.id }, { teamId: 1 },
  ]) expect((await owner.request({ ...expense, ...invalid })).ok).toBe(false);
  expect((await workspace(owner, { action: "open" })).entries).toEqual([]);
  const income = { ...expense, id: randomUUID(), type: "income", amount: "1500.50", description: "Урок" } as const;
  await workspace(owner, income);
  const saved = await workspace(tutor, expense);
  expect(saved.entries).toMatchObject([{ authorId: member.me.id, kopecks: 1234 }]);
  expect((await workspace(tutor, expense)).entries).toEqual(saved.entries);
  expect((await tutor.request({ ...expense, amount: "25" })).ok).toBe(false);
  const prior = db.prepare("SELECT * FROM entry ORDER BY id").all();
  for (const [service, id] of [[owner, expense.id], [tutor, income.id], [other, income.id]] as const) {
    expect((await service.request({ ...expense, action: "editEntry", amount: "9", id })).ok).toBe(false);
  }
  expect(db.prepare("SELECT * FROM entry ORDER BY id").all()).toEqual(prior);
  await workspace(tutor, { ...expense, action: "editEntry", amount: "13.5" });
  expect((await workspace(owner, { action: "open" })).entries.map(row => row.kopecks)).toEqual([1350, 150050]);
  expect((await workspace(other, { action: "open" })).entries).toEqual([]);
  await workspace(other, { ...income, id: randomUUID(), amount: "5" });
  expect((await workspace(owner, { action: "open" })).entries).toHaveLength(2);
  expect((await workspace(tutor, { action: "open" })).entries).toHaveLength(1);
  await tutor.request({ action: "signOut" });
  expect((await tutor.request({ ...expense, id: randomUUID() })).ok).toBe(false);
  expect(db.prepare("SELECT count(*) n FROM entry").get()?.n).toBe(3);
  db.close();
});
