import { ArrowDownLeft, ArrowUpRight, ChevronDown, Pencil, Plus, Wallet } from "lucide-react";
import { useState } from "react";
import { parseAmount, type Entry, type Workspace } from "../contract";
import { Dialog, Field, useAction } from "./controls";

function localDay() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, "0"), String(d.getDate()).padStart(2, "0")].join("-");
}

const monthLabel = new Intl.DateTimeFormat("ru", { month: "long", year: "numeric", timeZone: "UTC" });
const dayLabel = new Intl.DateTimeFormat("ru", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

function money(value: bigint, group = true) {
  const abs = value < 0n ? -value : value;
  const rubles = abs / 100n;
  const kopecks = abs % 100n;
  return (value < 0n ? "−" : "") + (group ? rubles.toLocaleString("ru") : rubles.toString())
    + (kopecks ? "," + String(kopecks).padStart(2, "0") : "");
}

function EntryForm({ entry, close, tutor }: {
  entry?: Entry; close: (day?: string) => void; tutor: boolean;
}) {
  const [id] = useState(() => entry?.id ?? crypto.randomUUID());
  const [type, setType] = useState(entry?.type ?? "income");
  const [amount, setAmount] = useState(entry ? money(BigInt(entry.kopecks), false) : "");
  const [day, setDay] = useState(entry?.day ?? localDay);
  const [description, setDescription] = useState(entry?.description ?? "");
  const { run, pending, error, setError } = useAction();
  return (
    <Dialog title={entry ? "Изменить операцию" : "Новая операция"} close={() => close()} pending={pending}>
      <form className="stack" onSubmit={async event => {
        event.preventDefault();
        if (!parseAmount(amount)) return setError("Введите сумму от 0,01 до 999 999 999,99 ₽. После запятой можно указать до двух цифр.");
        if (await run({ action: entry ? "editEntry" : "addEntry", id, type, amount, day, description })) close(day);
      }}>
        <fieldset disabled={pending} className="stack">
          <div className="toggle" role="group" aria-label="Тип операции">
            <button type="button" aria-pressed={type === "income"} onClick={() => setType("income")}>Доход</button>
            <button type="button" aria-pressed={type === "expense"} onClick={() => setType("expense")}>Расход</button>
          </div>
          <Field label="Сумма, ₽" value={amount} inputMode="decimal" required placeholder="0,00" maxLength={16}
            onChange={event => { setAmount(event.target.value); setError(""); }} />
          <Field label="Дата" value={day} type="date" min="0001-01-01" max="9999-12-31" required
            onChange={event => setDay(event.target.value)} />
          <Field label="Описание" value={description} maxLength={160}
            placeholder={type === "income" ? "Например, занятие по физике" : "Например, учебные пособия"}
            onChange={event => setDescription(event.target.value)} />
        </fieldset>
        {tutor && <p className="muted hint">Администратор команды увидит эту запись.</p>}
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={pending}>{pending ? "Сохраняем…" : "Сохранить"}</button>
      </form>
    </Dialog>
  );
}

export function Finance({ view: { me, members, entries } }: { view: Workspace }) {
  const [all, setAll] = useState(false);
  const [month, setMonth] = useState("");
  const [editing, setEditing] = useState<Entry | "new">();
  const available = entries.filter(row => all || row.authorId === me.id);
  const months = [...new Set(available.map(row => row.day.slice(0, 7)))];
  const visible = available.filter(row => row.day.startsWith(month));
  const totals = { income: 0n, expense: 0n };
  for (const row of visible) totals[row.type] += BigInt(row.kopecks);
  return (
    <>
      <div className="finance-heading row spread">
        <h1 tabIndex={-1}>Финансы</h1>
        <button className="primary" onClick={() => setEditing("new")}><Plus size={18} />Добавить операцию</button>
      </div>
      <div className="filters row spread">
        {me.role === "admin" ? (
          <div className="toggle" role="group" aria-label="Чьи операции">
            <button aria-pressed={!all} onClick={() => { setAll(false); setMonth(""); }}>Мои</button>
            <button aria-pressed={all} onClick={() => { setAll(true); setMonth(""); }}>Вся команда</button>
          </div>
        ) : <p className="muted">Мои операции</p>}
        <div className="select-box">
          <select aria-label="Период" value={month} onChange={e => setMonth(e.target.value)}>
            <option value="">За всё время</option>
            {months.map(value => <option value={value} key={value}>{monthLabel.format(new Date(value + "-01"))}</option>)}
          </select>
          <ChevronDown size={16} aria-hidden />
        </div>
      </div>
      <dl className="totals" aria-live="polite">
        <div><dt>Доходы</dt><dd className="income">{money(totals.income)} ₽</dd></div>
        <div><dt>Расходы</dt><dd className="expense">{money(totals.expense)} ₽</dd></div>
        <div><dt>Итого</dt><dd>{money(totals.income - totals.expense)} ₽</dd></div>
      </dl>
      <section className="ledger">
        <h2>Журнал операций</h2>
        {!visible.length && (
          <div className="empty">
            <span className="choice-icon"><Wallet size={26} /></span>
            <h3>Операций пока нет</h3>
            <p className="muted">Добавьте первый доход или расход. Суммы появятся в журнале.</p>
          </div>
        )}
        {visible.map(row => {
          const income = row.type === "income";
          const title = row.description || (income ? "Доход" : "Расход");
          return (
            <article key={row.id} className="transaction">
              <span className={income ? "income" : "expense"} aria-label={income ? "Доход" : "Расход"}>
                {income ? <ArrowDownLeft size={20} /> : <ArrowUpRight size={20} />}
              </span>
              <div>
                <h3>{title}</h3>
                <p>{dayLabel.format(new Date(row.day))}
                  {all && " · " + members.find(person => "id" in person && person.id === row.authorId)?.name}
                </p>
              </div>
              <strong className={row.type}>{income ? "+" : "−"}{money(BigInt(row.kopecks))} ₽</strong>
              {row.authorId === me.id && (
                <button aria-label={`Изменить операцию «${title}»`} title="Изменить операцию" className="icon"
                  onClick={() => setEditing(row)}><Pencil size={16} /></button>
              )}
            </article>
          );
        })}
      </section>
      {editing && <EntryForm entry={editing === "new" ? undefined : editing} tutor={me.role === "tutor"}
        close={day => {
          if (day && month && !day.startsWith(month)) setMonth("");
          setEditing(undefined);
        }} />}
    </>
  );
}
