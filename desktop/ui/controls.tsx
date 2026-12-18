import { Check, Eye, EyeOff, LockKeyhole, X, type LucideIcon } from "lucide-react";
import { createContext, useContext, useLayoutEffect, useId, useRef, useState, type ComponentProps, type ReactNode } from "react";
import type { Command, State } from "../contract";

export const SetView = createContext<(state: State) => void>(() => {});

export function useAction() {
  const update = useContext(SetView);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  async function run(command: Command) {
    setPending(true);
    setError("");
    try {
      const result = await window.studiry.request(command);
      if (result.ok) {
        update(result.state);
        return result.state;
      }
      setError(result.error);
    } catch {
      setError("Не удалось выполнить операцию. Попробуйте ещё раз.");
    } finally {
      setPending(false);
    }
  }
  return { run, pending, error, setError };
}

export function Field({ label, icon: Icon, children, ...input }: ComponentProps<"input"> & {
  label: string; icon?: LucideIcon;
}) {
  const id = useId();
  return (
    <div className="control">
      <label htmlFor={id}>{label}</label>
      <div className="field">
        {Icon && <Icon size={18} aria-hidden />}
        <input {...input} id={id} />
        {children}
      </div>
    </div>
  );
}

export function Password({ signIn, ...props }: { signIn: boolean; value: string; onChange: ComponentProps<"input">["onChange"] }) {
  const [show, setShow] = useState(false);
  return (
    <Field label="Пароль" icon={LockKeyhole} type={show ? "text" : "password"} required
      autoComplete={signIn ? "current-password" : "new-password"} maxLength={128}
      placeholder={signIn ? "Введите пароль" : "Не менее 8 символов"} {...props}>
      <button type="button" className="icon" aria-label={show ? "Скрыть пароль" : "Показать пароль"}
        onClick={() => setShow(!show)}>
        {show ? <EyeOff size={19} /> : <Eye size={19} />}
      </button>
    </Field>
  );
}

export function Choice({ title, icon: Icon, children, selected, onSelect }: {
  title: string; icon: LucideIcon; children: ReactNode; selected: boolean; onSelect: () => void;
}) {
  return (
    <label className="choice">
      <input type="radio" name="choice" value={title} aria-label={title} checked={selected} onChange={onSelect} />
      <span className="choice-icon"><Icon size={25} aria-hidden /></span>
      <span className="choice-label"><strong>{title}</strong><span>{children}</span></span>
      <span className="marker" aria-hidden>{selected && <Check size={14} strokeWidth={3} />}</span>
    </label>
  );
}

export function Dialog({ title, children, close, pending }: {
  title: string; children: ReactNode; close: () => void; pending: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const id = useId();
  useLayoutEffect(() => {
    const el = dialog.current!;
    const trigger = document.activeElement;
    el.showModal();
    el.querySelector<HTMLElement>("input:not([type=radio]),select")?.focus();
    return () => {
      el.close();
      if (trigger instanceof HTMLElement) trigger.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog ref={dialog} aria-labelledby={id} onCancel={event => {
      event.preventDefault();
      if (!pending) close();
    }}>
      <div className="row spread dialog-title">
        <h2 id={id}>{title}</h2>
        <button className="icon" type="button" onClick={close} disabled={pending} aria-label="Закрыть"><X size={20} /></button>
      </div>
      {children}
    </dialog>
  );
}
