import { useEffect, useRef, useState } from "react";
import {
  BookOpen, Check, Copy, LogOut, Pencil, UserRound, UsersRound, Wallet,
} from "lucide-react";
import { Brand } from "./brand";
import { goals, type RosterMember, type Workspace } from "../contract";
import { Dialog, Field, useAction } from "./controls";
import { Finance } from "./finance";
import { Subjects } from "./subjects";

const navigation = [
  { id: "team", title: "Команда", icon: UsersRound },
  { id: "finance", title: "Финансы", icon: Wallet },
  { id: "profile", title: "Мой профиль", icon: UserRound },
] as const;

export function Dashboard({ view }: { view: Workspace }) {
  const [page, setPage] = useState<typeof navigation[number]["id"]>("team");
  const { run, pending, error } = useAction();
  const content = useRef<HTMLElement>(null);

  useEffect(() => {
    content.current?.querySelector("h1")?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [page]);

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Меню">
          {navigation.map(({ id, title, icon: Icon }) => (
            <button type="button" key={id} aria-current={page === id ? "page" : undefined}
              onClick={() => setPage(id)}><Icon size={19} aria-hidden />{title}</button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="row user-info">
            <Avatar member={view.me} />
            <div><strong>{view.me.name}</strong><p>{roleLabel(view.me)}</p></div>
          </div>
          <button className="logout" aria-label="Выйти" title="Выйти"
            onClick={() => run({ action: "signOut" })} disabled={pending}>
            <LogOut size={18} aria-hidden /><span>{pending ? "Выходим…" : "Выйти"}</span>
          </button>
          {error && <p role="alert">{error}</p>}
        </div>
      </aside>
      <main className="content" ref={content}>
        {page === "team" && <Team view={view} />}
        {page === "finance" && <Finance view={view} />}
        {page === "profile" && <Profile view={view} />}
      </main>
    </div>
  );
}

function roleLabel(member: RosterMember) {
  return member.role === "admin" ? "Администратор" : "Репетитор";
}

function Avatar({ member }: { member: RosterMember }) {
  return (
    <span className={`avatar ${member.role}`} aria-hidden>
      {member.name.split(/\s+/).slice(0, 2).map(word => Array.from(word)[0]).join("").toUpperCase()}
    </span>
  );
}

function Rename({ name, close }: { name: string; close: () => void }) {
  const { run, pending, error, setError } = useAction();
  const [value, setValue] = useState(name);
  return (
    <Dialog title="Переименовать команду" close={close} pending={pending}>
      <form className="stack" onSubmit={async event => {
        event.preventDefault();
        if (!value.trim()) return setError("Введите название команды.");
        if (await run({ action: "renameTeam", name: value })) close();
      }}>
        <Field label="Название команды" value={value} required maxLength={80}
          onChange={event => setValue(event.target.value)} readOnly={pending} />
        {error && <p role="alert">{error}</p>}
        <button className="primary" disabled={pending}>{pending ? "Сохраняем…" : "Сохранить"}</button>
      </form>
    </Dialog>
  );
}

function Invitation({ code, alone }: { code: string; alone: boolean }) {
  const [status, setStatus] = useState<"copied" | "failed">();
  const formatted = code.match(/.{4}/g)!.join("-");
  useEffect(() => {
    if (status !== "copied") return;
    const timeout = setTimeout(() => setStatus(undefined), 2500);
    return () => clearTimeout(timeout);
  }, [status]);

  return (
    <section className="invite">
      <div>
        <h2>{alone ? "Как добавить репетитора" : "Код приглашения"}</h2>
        {alone && <p>Скопируйте код и выйдите из аккаунта. Коллеге нужно зарегистрироваться в том же профиле Windows, выбрать «Репетитор» → «Присоединяюсь к команде» и ввести код.</p>}
      </div>
      <div className="code-block">
        <div className="row">
          <code aria-label="Код приглашения">{formatted}</code>
          <button type="button" className="icon" title="Скопировать код" aria-label="Скопировать код"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(formatted);
                setStatus("copied");
              } catch { setStatus("failed"); }
            }}>{status === "copied" ? <Check size={18} /> : <Copy size={18} />}</button>
        </div>
        {status === "copied" && <p role="status">Код скопирован</p>}
        {status === "failed" && <p role="alert">Выделите код и нажмите Ctrl+C.</p>}
      </div>
    </section>
  );
}

function Team({ view: { me, members, team } }: { view: Workspace }) {
  const [renaming, setRenaming] = useState(false);
  return (
    <>
      <div className="team-cover"><img src="study.png" alt="" /></div>
      <div className="team-heading">
        <div className="row">
          <h1 tabIndex={-1}>{team.name}</h1>
          {me.role === "admin" &&
            <button className="icon" title="Переименовать команду" aria-label="Переименовать команду"
              onClick={() => setRenaming(true)}><Pencil size={18} /></button>}
        </div>
        {team.direction && <p className="muted">{team.direction}</p>}
      </div>
      {renaming && <Rename name={team.name} close={() => setRenaming(false)} />}
      {team.code && <Invitation code={team.code} alone={members.length === 1} />}
      <section className="roster">
        <h2>Участники <span>{members.length}</span></h2>
        {members.map((person, index) => (
          <article className="member" key={"id" in person ? person.id : "peer-" + index}>
            <Avatar member={person} />
            <div className="member-details">
              <div className="member-name">
                <h3>{person.name}{"id" in person && person.id === me.id && <span className="muted"> (вы)</span>}</h3>
                <span className={`role ${person.role}`}>{roleLabel(person)}</span>
              </div>
              {"subjects" in person && person.subjects.map(subject => {
                const details = [...subject.goals.map(goal => goals[goal]), subject.note].filter(Boolean).join(" · ");
                return (
                  <div className="subject-summary" key={subject.name}>
                    <BookOpen size={16} aria-hidden /><div><strong>{subject.name}</strong>
                    {details && <p>{details}</p>}</div>
                  </div>
                );
              })}
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function Profile({ view: { me, team } }: { view: Workspace }) {
  const [items, setItems] = useState(me.subjects);
  const [saved, setSaved] = useState(false);
  const { run, pending, error, setError } = useAction();
  return (
    <>
      <h1 tabIndex={-1}>Мой профиль</h1>
      <div className="row profile-card">
        <Avatar member={me} />
        <div><h2>{me.name}</h2><p>{me.email}</p>
          <p>{me.kind === "business" ? "Предприниматель" : "Репетитор"} · {roleLabel(me)} команды «{team.name}»</p>
        </div>
      </div>
      <form className="profile-form" onSubmit={async event => {
        event.preventDefault();
        if (!items.length && me.kind === "tutor") return setError("Выберите хотя бы один предмет.");
        if (await run({ action: "saveSubjects", subjects: items })) setSaved(true);
      }}>
        <h2>Предметы и цели занятий</h2>
        <p className="muted">{me.role === "admin" ? "Эти сведения видны только вам." :
          "Ваши предметы, цели и пометки видите только вы и администратор команды."}</p>
        <fieldset disabled={pending}>
          <Subjects items={items} change={next => { setSaved(false); setError(""); setItems(next); }} />
        </fieldset>
        {error && <p role="alert">{error}</p>}
        <div className="row">
          <button className="primary" disabled={pending}>{pending ? "Сохраняем…" : "Сохранить"}</button>
          {saved && <p className="success" role="status">Изменения сохранены</p>}
        </div>
      </form>
    </>
  );
}
