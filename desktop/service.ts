import { randomBytes, randomInt, scrypt, timingSafeEqual } from "node:crypto";
import type { DatabaseSync } from "node:sqlite";
import { z } from "zod";
import { command, journalRow, member, parseAmount, rosterName, type Member, type Reply, type Workspace } from "./contract";
import { transaction } from "./database";

type Input = z.output<typeof command>;
class InputError extends Error {}

function passwordDigest(password: string, salt: Uint8Array) {
  return new Promise<Buffer>((resolve, reject) => {
    scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 },
      (error, digest) => error ? reject(error) : resolve(digest));
  });
}

function inviteCode() {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from({ length: 12 }, () => alphabet[randomInt(alphabet.length)]).join("");
}

// One local session per app window. Only the main process can set its account.
export class DesktopService {
  private accountId?: number;
  private pending = false;
  private failures: number[] = [];

  constructor(private readonly db: DatabaseSync) {}

  async request(raw: unknown): Promise<Reply> {
    if (this.pending) return { ok: false, error: "Дождитесь завершения операции." };
    this.pending = true;
    try {
      const parsed = command.safeParse(raw);
      if (!parsed.success) throw new InputError("Проверьте заполненные поля.");
      const input = parsed.data;
      if (input.action === "signOut") this.accountId = undefined;
      if (!this.accountId) {
        const hasUsers = !!this.db.prepare("SELECT 1 FROM account LIMIT 1").get();
        if (input.action === "open" || input.action === "signOut") {
          return { ok: true, state: { status: "guest", hasUsers } };
        }
        this.failures = this.failures.filter(time => Date.now() - time < 30000);
        if (this.failures.length >= 8) throw new InputError("Слишком много попыток. Подождите 30 секунд.");
        if (input.action === "checkInvite") {
          const team = this.invitation(input.code);
          return { ok: true, state: { status: "guest", hasUsers, inviteName: String(team.name) } };
        }
        if (input.action === "signIn") this.accountId = await this.signIn(input);
        else if (input.action === "register") this.accountId = await this.register(input);
        else throw new InputError("Войдите в аккаунт.");
        this.failures = [];
      } else if (input.action !== "open") {
        const id = this.accountId;
        transaction(this.db, () => this.update(id, input));
      }
      return { ok: true, state: this.workspace(this.accountId) };
    } catch (error) {
      if (error instanceof InputError) return { ok: false, error: error.message };
      return { ok: false, error: "Не удалось выполнить операцию. Проверьте доступ к локальной базе и повторите попытку." };
    } finally {
      this.pending = false;
    }
  }

  private invitation(code: string) {
    const team = this.db.prepare("SELECT id, name FROM team WHERE code = ?").get(code);
    if (!team) {
      this.failures.push(Date.now());
      throw new InputError("Команда не найдена. Проверьте код приглашения.");
    }
    return team;
  }

  private async signIn(input: Extract<Input, { action: "signIn" }>) {
    const row = this.db.prepare("SELECT id, salt, digest FROM account WHERE email = ?").get(input.email);
    const digest = await passwordDigest(input.password, row?.salt instanceof Uint8Array ? row.salt : randomBytes(16));
    if (!(row?.digest instanceof Uint8Array) || !timingSafeEqual(digest, row.digest)) {
      this.failures.push(Date.now());
      throw new InputError("Проверьте почту и пароль.");
    }
    return Number(row.id);
  }

  private async register({ name, email, password, profile }: Extract<Input, { action: "register" }>) {
    const salt = randomBytes(16);
    const digest = await passwordDigest(password, salt);
    return transaction(this.db, () => {
      if (this.db.prepare("SELECT 1 FROM account WHERE email = ?").get(email)) {
        this.failures.push(Date.now());
        throw new InputError("Эта почта уже зарегистрирована. Войдите в аккаунт или укажите другую почту.");
      }

      const teamId = profile.kind === "join"
        ? this.invitation(profile.code).id
        : this.db.prepare("INSERT INTO team (name, direction, code) VALUES (?, ?, ?)")
          .run(profile.teamName, profile.kind === "business" ? profile.direction : "", inviteCode()).lastInsertRowid;

      const created = this.db.prepare(`
        INSERT INTO account (name, email, salt, digest, teamId, kind, role, subjects)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).run(name, email, salt, digest, teamId,
        profile.kind === "business" ? "business" : "tutor",
        profile.kind === "join" ? "tutor" : "admin", JSON.stringify(profile.subjects));
      return Number(created.lastInsertRowid);
    });
  }

  private workspace(id: number): Workspace {
    const account = this.db.prepare(`
      SELECT a.email, a.teamId, a.role, t.name, t.direction, CASE WHEN a.role = 'admin' THEN t.code END AS code
      FROM account a JOIN team t ON t.id = a.teamId WHERE a.id = ?
    `).get(id);
    if (!account) throw new InputError("Войдите в аккаунт.");

    const members = this.db.prepare(`
      SELECT id, name, kind, role, CASE WHEN id = ? OR ? = 'admin' THEN subjects END AS subjects
      FROM account WHERE teamId = ? ORDER BY role, id
    `).all(id, account.role, account.teamId).map(row => row.subjects === null
      ? rosterName.parse(row)
      : member.parse({ ...row, subjects: JSON.parse(String(row.subjects)) }));
    const me = members.find((person): person is Member => "id" in person && person.id === id);
    if (!me) throw new InputError("Войдите в аккаунт.");

    const entries = this.db.prepare(`
      SELECT e.id, e.authorId, e.type, e.kopecks, e.day, e.description
      FROM account viewer JOIN account author ON author.teamId = viewer.teamId
      JOIN entry e ON e.authorId = author.id
      WHERE viewer.id = ? AND (viewer.role = 'admin' OR author.id = viewer.id)
      ORDER BY e.day DESC, e.rowid DESC
    `).all(id).map(row => journalRow.parse(row));

    return {
      status: "member", me: { ...me, email: String(account.email) },
      team: {
        name: String(account.name), direction: String(account.direction),
        ...(account.code ? { code: String(account.code) } : {}),
      },
      members, entries,
    };
  }

  private update(id: number, input: Input) {
    switch (input.action) {
      case "renameTeam": {
        const result = this.db.prepare(`
          UPDATE team SET name = ? WHERE id = (SELECT teamId FROM account WHERE id = ? AND role = 'admin')
        `).run(input.name, id);
        if (!result.changes) throw new InputError("Только администратор может переименовать команду.");
        return;
      }
      case "saveSubjects": {
        const result = this.db.prepare(`
          UPDATE account SET subjects = ? WHERE id = ? AND (kind = 'business' OR ? > 0)
        `).run(JSON.stringify(input.subjects), id, input.subjects.length);
        if (!result.changes) throw new InputError("Выберите хотя бы один предмет.");
        return;
      }
      case "editEntry":
      case "addEntry": {
        const amount = parseAmount(input.amount);
        if (!amount) throw new InputError("Проверьте сумму.");
        const data = [input.type, amount, input.day, input.description, input.id, id];
        // Replaying the same add after a lost response must not duplicate or overwrite a payment.
        const result = input.action === "editEntry"
          ? this.db.prepare(`
              UPDATE entry SET type = ?, kopecks = ?, day = ?, description = ?
              WHERE id = ? AND authorId = ?
            `).run(...data)
          : this.db.prepare(`
              INSERT INTO entry (type, kopecks, day, description, id, authorId) VALUES (?, ?, ?, ?, ?, ?)
              ON CONFLICT(id) DO NOTHING
            `).run(...data);
        if (!result.changes && !(input.action === "addEntry" && this.db.prepare(`
          SELECT 1 FROM entry WHERE type = ? AND kopecks = ? AND day = ? AND description = ? AND id = ? AND authorId = ?
        `).get(...data))) throw new InputError("Не удалось сохранить запись. Проверьте журнал.");
        return;
      }
      default: throw new InputError("Сначала выйдите из аккаунта.");
    }
  }
}
