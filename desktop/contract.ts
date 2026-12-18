import { z } from "zod";

export const goals = {
  progress: "Повышение успеваемости",
  oge: "Подготовка к ОГЭ",
  ege: "Подготовка к ЕГЭ",
  homework: "Выполнение ДЗ",
  olympiad: "Подготовка к олимпиадам",
};

const text = (length: number) => z.string().trim().min(1).max(length).regex(/^[^\p{Cc}]+$/u);
export const email = z.string().trim().toLowerCase().max(254).pipe(z.email());
const credentials = { email, password: z.string().min(8).max(128).regex(/\S/) };
export const code = z.string().max(40).transform(value => value.toUpperCase().replace(/[\s-]/g, ""))
  .pipe(z.string().regex(/^[A-HJ-NP-Z2-9]{12}$/));

const goal = z.enum(["progress", "oge", "ege", "homework", "olympiad"]);
const subject = z.strictObject({
  name: text(64),
  goals: z.array(goal).max(5).refine(values => new Set(values).size === values.length),
  note: z.string().trim().max(160).regex(/^[^\p{Cc}]*$/u),
});
export const subjects = z.array(subject).max(30).refine(list =>
  new Set(list.map(item => item.name.toLowerCase().replace(/\s+/g, " "))).size === list.length
);
export type Subject = z.infer<typeof subject>;

const registration = z.discriminatedUnion("kind", [
  z.strictObject({ kind: z.literal("solo"), teamName: text(80), subjects: subjects.min(1) }),
  z.strictObject({ kind: z.literal("business"), teamName: text(80), direction: text(100), subjects }),
  z.strictObject({ kind: z.literal("join"), code, subjects: subjects.min(1) }),
]);

// Convert a decimal string to kopecks without multiplying a floating-point amount.
export function parseAmount(value: string) {
  const clean = value.trim().replace(",", ".");
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(clean)) return null;
  const [whole, fraction = ""] = clean.split(".");
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, "0"));
  return amount > 0 ? amount : null;
}

const entry = {
  id: z.uuid(),
  type: z.enum(["income", "expense"]),
  amount: z.string().max(16).refine(value => parseAmount(value) !== null),
  day: z.iso.date().refine(value => !value.startsWith("0000")),
  description: z.string().trim().max(160).regex(/^[^\p{Cc}]*$/u),
};

export const command = z.discriminatedUnion("action", [
  z.strictObject({ action: z.literal("open") }),
  z.strictObject({ action: z.literal("checkInvite"), code }),
  z.strictObject({ action: z.literal("register"), ...credentials, name: text(80), profile: registration }),
  z.strictObject({ action: z.literal("signIn"), ...credentials }),
  z.strictObject({ action: z.literal("signOut") }),
  z.strictObject({ action: z.literal("renameTeam"), name: text(80) }),
  z.strictObject({ action: z.literal("saveSubjects"), subjects }),
  z.strictObject({ action: z.literal("addEntry"), ...entry }),
  z.strictObject({ action: z.literal("editEntry"), ...entry }),
]);
export type Command = z.input<typeof command>;

export const rosterName = z.object({
  name: z.string(), role: z.enum(["admin", "tutor"]),
});
export const member = rosterName.extend({
  id: z.int(), kind: z.enum(["tutor", "business"]), subjects,
});
export type Member = z.infer<typeof member>;
export type RosterMember = Member | z.infer<typeof rosterName>;
export const journalRow = z.object({
  id: z.string(), authorId: z.int(), type: entry.type, kopecks: z.int().positive(),
  day: z.string(), description: z.string(),
});
export type Entry = z.infer<typeof journalRow>;
export type Workspace = {
  status: "member";
  me: Member & { email: string };
  team: { name: string; direction: string; code?: string };
  members: RosterMember[];
  entries: Entry[];
};
export type Guest = { status: "guest"; hasUsers: boolean; inviteName?: string };
export type State = Guest | Workspace;
export type Reply = { ok: true; state: State } | { ok: false; error: string };
export type Request = (input: Command) => Promise<Reply>;

declare global {
  interface Window {
    studiry: { request: Request };
  }
}
