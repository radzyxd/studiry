import { useEffect, useRef, useState, type SubmitEvent } from "react";
import {
  ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, Building2, GraduationCap, KeyRound,
  Mail, Monitor, UserRound, UsersRound,
} from "lucide-react";
import { Brand } from "./brand";
import { code, email, type Command, type Guest, type Subject } from "../contract";
import { Choice, Field, Password, useAction } from "./controls";
import { Subjects } from "./subjects";

type Step = "role" | "team" | "subjects" | "account" | "login";

export function Auth({ guest }: { guest: Guest }) {
  const [step, setStep] = useState<Step>(guest.hasUsers ? "login" : "role");
  const [business, setBusiness] = useState(false);
  const [join, setJoin] = useState(false);
  const [teach, setTeach] = useState(false);
  const [teamName, setTeamName] = useState("");
  const [direction, setDirection] = useState("");
  const [invite, setInvite] = useState("");
  const [items, setItems] = useState<Subject[]>([]);
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [password, setPassword] = useState("");
  const { run, pending, error, setError } = useAction();
  const heading = useRef<HTMLHeadingElement>(null);
  const signIn = step === "login";
  const joining = !business && join;
  const teaches = !business || teach;
  const steps: Step[] = teaches ? ["role", "team", "subjects", "account"] : ["role", "team", "account"];
  const index = steps.indexOf(step);
  const team = joining ? guest.inviteName : teamName.trim();

  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    window.scrollTo(0, 0);
  }, [step]);

  function move(destination: Step) {
    setError("");
    if (destination === "login" || signIn) setPassword("");
    setStep(destination);
  }

  async function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    if (step === "team") {
      if (joining) {
        if (!code.safeParse(invite).success) return setError("Код состоит из 12 латинских букв и цифр. Проверьте код приглашения.");
        if (!await run({ action: "checkInvite", code: invite })) return;
      } else {
        if (!teamName.trim()) return setError("Введите название команды.");
        if (business && !direction.trim()) return setError("Укажите направление работы.");
      }
    }
    if (step === "subjects" && !items.length) return setError("Выберите хотя бы один предмет.");
    if (!signIn && step !== "account") return move(steps[index + 1]);

    if (!signIn && !name.trim()) return setError("Укажите, как к вам обращаться.");
    if (!email.safeParse(address).success) return setError("Проверьте адрес электронной почты.");
    if (password.length < 8 || !password.trim()) {
      return setError(signIn ? "Проверьте почту и пароль." : "Введите пароль из 8 или более символов.");
    }
    if (signIn) {
      await run({ action: "signIn", email: address, password });
      return;
    }
    const profile: Extract<Command, { action: "register" }>["profile"] = business
      ? { kind: "business", teamName, direction, subjects: teach ? items : [] }
      : joining ? { kind: "join", code: invite, subjects: items } : { kind: "solo", teamName, subjects: items };
    await run({ action: "register", email: address, password, name, profile });
  }

  const [title, subtitle] = {
    role: ["Создайте аккаунт", "Выберите, как вы будете работать в Studiry."],
    team: business ? ["Ваша команда", "Вы станете администратором и получите код приглашения."]
      : ["Как вы работаете?", "Создайте свою команду или войдите по приглашению."],
    subjects: ["Что вы преподаёте?", "Отметьте цели занятий по каждому предмету."],
    account: ["Данные для входа", `${joining ? "Репетитор" : "Администратор"} команды «${team}»`],
    login: ["С возвращением!", "Войдите в свой аккаунт Studiry."],
  }[step];
  const submitLabel = signIn ? "Войти" : step === "account" ? "Создать аккаунт" : "Продолжить";
  const busyLabel = signIn ? "Входим…" : step === "account" ? "Создаём аккаунт…" : "Проверяем код…";

  return (
    <main className={`auth ${step === "subjects" ? "auth-subjects" : ""}`}>
      <section className="auth-content">
        <Brand />
        <form className="auth-form" onSubmit={submit} method="post">
          {!signIn && (
            <div className="progress">
              {index > 0 && <button className="back" aria-label="Назад" title="Назад" type="button" disabled={pending}
                onClick={() => move(steps[index - 1])}><ArrowLeft size={17} /></button>}
              <span>Шаг {index + 1} из {steps.length}</span>
              <div aria-hidden className="segments">
                {steps.map((s, i) => <span className={i <= index ? "filled" : ""} key={s} />)}
              </div>
            </div>
          )}
          <h1 ref={heading} tabIndex={-1}>{title}</h1>
          <p className="muted subtitle">{subtitle}</p>

          <fieldset className="steps" disabled={pending} key={step} onChange={() => { if (error) setError(""); }}>
            {step === "role" && (
              <fieldset className="choices" aria-label="Кто вы?">
                <Choice icon={GraduationCap} title="Репетитор" selected={!business} onSelect={() => setBusiness(false)}>
                  Преподаю самостоятельно или в команде
                </Choice>
                <Choice icon={BriefcaseBusiness} title="Предприниматель" selected={business} onSelect={() => setBusiness(true)}>
                  Управляю командой репетиторов и могу вести занятия
                </Choice>
              </fieldset>
            )}
            {step === "team" && <>
              {!business && (
                <fieldset className="choices" aria-label="Формат работы">
                  <Choice icon={UserRound} title="Работаю на себя" selected={!join} onSelect={() => setJoin(false)}>
                    Я самозанятый и создам свою команду
                  </Choice>
                  <Choice icon={UsersRound} title="Присоединяюсь к команде" selected={join} onSelect={() => setJoin(true)}>
                    У меня есть код от администратора
                  </Choice>
                </fieldset>
              )}
              {joining ? (
                <div>
                  <Field label="Код приглашения" icon={KeyRound} value={invite} required maxLength={40}
                    placeholder="XXXX-XXXX-XXXX" autoComplete="off" onChange={event => setInvite(event.target.value)} />
                  <p className="hint">Код действует в том же профиле Windows, где создана команда.</p>
                </div>
              ) : (
                <Field label="Название команды" icon={Building2} value={teamName} required maxLength={80}
                  placeholder="Например, «Точка роста»" onChange={event => setTeamName(event.target.value)} />
              )}
              {business && <>
                <Field label="Направление работы" icon={BookOpen} value={direction} required maxLength={100}
                  placeholder="Например, иностранные языки" onChange={event => setDirection(event.target.value)} />
                <label className="check"><input type="checkbox" checked={teach}
                  onChange={event => setTeach(event.target.checked)} />Я тоже веду занятия</label>
              </>}
            </>}
            {step === "subjects" && <Subjects items={items} change={next => { setError(""); setItems(next); }} />}
            {(step === "account" || signIn) && <>
              {!signIn && <Field label="Ваше имя" icon={UserRound} required maxLength={80} autoComplete="name"
                placeholder="Имя и фамилия" value={name} onChange={event => setName(event.target.value)} />}
              <Field label="Электронная почта" icon={Mail} type="email" required maxLength={254}
                placeholder="name@example.com" autoComplete="username" value={address} onChange={e => setAddress(e.target.value)} />
              <Password signIn={signIn} value={password} onChange={e => setPassword(e.target.value)} />
            </>}
          </fieldset>
          {error && <p role="alert">{error}</p>}
          <button type="submit" className="primary submit" disabled={pending}>
            {pending ? busyLabel : <>{submitLabel}<ArrowRight size={19} aria-hidden /></>}
          </button>
          <p className="switch">
            {signIn ? "Нет аккаунта?" : "Уже есть аккаунт?"}{" "}
            <button type="button" className="text-button" disabled={pending} onClick={() => move(signIn ? "role" : "login")}>
              {signIn ? "Зарегистрироваться" : "Войти"}
            </button>
          </p>
        </form>
        <p className="local"><Monitor size={15} aria-hidden />Данные хранятся на этом компьютере</p>
      </section>
      <div className="art"><img src="study.png" alt="" /></div>
    </main>
  );
}
