import { useId, useState } from "react";
import { ChevronDown, Plus, Trash2 } from "lucide-react";
import { goals, type Subject } from "../contract";
import { Field } from "./controls";

const options = [
  "Математика", "Русский язык", "Английский язык", "Физика", "Информатика", "Химия", "Биология",
  "История", "Обществознание", "Литература", "География", "Начальная школа", "Немецкий язык",
  "Французский язык", "Китайский язык", "Испанский язык", "Программирование", "Музыка", "Рисование",
];
const keys = Object.keys(goals) as (keyof typeof goals)[];

export function Subjects({ items, change }: { items: Subject[]; change: (next: Subject[]) => void }) {
  const [index, setIndex] = useState(0);
  const [custom, setCustom] = useState<string | null>(null);
  const [error, setError] = useState("");
  const id = useId();
  const current = items[index];
  const exists = (value: string) => items.some(item => item.name.toLowerCase() === value.toLowerCase());

  function add(value: string) {
    const name = value.trim().replace(/\s+/g, " ");
    if (!name) return setError("Введите название предмета.");
    if (exists(name)) return setError("Такой предмет уже есть в списке.");
    setCustom(null);
    setError("");
    setIndex(items.length);
    change([...items, { name, goals: ["progress"], note: "" }]);
  }

  function update(patch: Partial<Subject>) {
    change(items.map((subject, i) => i === index ? { ...subject, ...patch } : subject));
  }

  return (
    <div className="subjects">
      {items.length > 0 && (
        <div className="chips" role="group" aria-label="Мои предметы">
          {items.map((subject, i) => (
            <button type="button" key={subject.name} aria-pressed={i === index}
              onClick={() => setIndex(i)}>{subject.name}</button>
          ))}
        </div>
      )}
      {items.length < 30 && (
        <div className="select-box">
          <Plus size={18} aria-hidden />
          <select aria-label="Добавить предмет" value={custom === null ? "" : "other"} onChange={event => {
            if (event.target.value === "other") setCustom("");
            else add(event.target.value);
          }}>
            <option value="" disabled>{items.length ? "Добавить предмет" : "Выберите предмет"}</option>
            {options.filter(name => !exists(name)).map(name => <option key={name}>{name}</option>)}
            <option value="other">Другой предмет…</option>
          </select>
          <ChevronDown size={18} aria-hidden />
        </div>
      )}
      {custom !== null && (
        <div className="custom-subject">
          <Field label="Название предмета" value={custom} autoFocus maxLength={64}
            onChange={e => setCustom(e.target.value)} onKeyDown={e => {
              if (e.key === "Enter") { e.preventDefault(); add(custom); }
            }}>
            <button type="button" className="text-button" onClick={() => add(custom)}>Добавить</button>
            <button type="button" className="text-button" onClick={() => { setCustom(null); setError(""); }}>Отмена</button>
          </Field>
          {error && <p role="alert">{error}</p>}
        </div>
      )}
      {current && (
        <section className="subject-panel" aria-labelledby={id}>
          <div className="row spread">
            <h3 id={id}>{current.name}</h3>
            <button type="button" className="icon" aria-label={`Убрать предмет «${current.name}»`}
              title="Убрать предмет" onClick={() => {
                change(items.filter((_, i) => i !== index));
                setIndex(Math.max(0, index - 1));
              }}><Trash2 size={17} /></button>
          </div>
          <fieldset>
            <legend>Цели занятий</legend>
            {keys.map(key => (
              <label className="check" key={key}>
                <input type="checkbox" checked={current.goals.includes(key)} onChange={event =>
                  update({ goals: event.target.checked ? [...current.goals, key] : current.goals.filter(k => k !== key) })
                } />
                {goals[key]}
              </label>
            ))}
          </fieldset>
          <Field label="Пометка" value={current.note} maxLength={160} placeholder="Необязательно"
            onChange={event => update({ note: event.target.value })} />
        </section>
      )}
    </div>
  );
}
