import { createRoot } from "react-dom/client";
import { useEffect, useState } from "react";
import type { State } from "../contract";
import { SetView } from "./controls";
import { Auth } from "./auth";
import { Dashboard } from "./workspace";
import "./base.css";
import "./auth.css";
import "./workspace.css";

function App() {
  const [view, setView] = useState<State>();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    window.studiry.request({ action: "open" })
      .then(reply => reply.ok ? setView(reply.state) : setFailed(true))
      .catch(() => setFailed(true));
  }, []);

  if (failed) return (
    <main className="loading">
      <h1>Не удалось открыть Studiry</h1>
      <button className="primary" onClick={() => location.reload()}>Попробовать ещё раз</button>
    </main>
  );
  if (!view) return <p className="loading" role="status">Открываем Studiry…</p>;
  return (
    <SetView.Provider value={setView}>
      {view.status === "guest" ? <Auth guest={view} /> : <Dashboard view={view} />}
    </SetView.Provider>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
