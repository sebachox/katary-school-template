import { useEffect, useState } from "react";
import { api } from "./api";
import { config } from "./config";
import type { Item } from "./types";
import { AgentChat } from "./components/AgentChat";
import { ItemForm } from "./components/ItemForm";
import { ItemList } from "./components/ItemList";
import { ChatIcon, RazorIcon } from "./components/Icons";

export default function App() {
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = () =>
    api
      .getItems()
      .then((data) => {
        setItems(data);
        setError(null);
      })
      .catch(() => setError("No pudimos cargar los servicios. Revisa que la API esté corriendo (dotnet run en backend/) y recarga la página."))
      .finally(() => setLoading(false));

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="app" style={{ ["--accent" as string]: config.accentColor }}>
      <header className="topbar">
        <div className="container topbar-inner">
          <a className="brand" href="#">
            <RazorIcon /> {config.brandName}
          </a>
          <a className="topbar-link" href="#asistente">
            <ChatIcon /> Pregúntale a {config.agentName}
          </a>
        </div>
      </header>

      <main className="container layout">
        <section aria-labelledby="titulo-servicios">
          <div className="intro">
            <h1 id="titulo-servicios">{config.itemsTitle}</h1>
            <p className="tagline">{config.tagline} Cada servicio muestra su precio y cuánto tiempo ocupa en la agenda.</p>
          </div>

          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
          <ItemList items={items} loading={loading && !error} onDelete={(id) => api.deleteItem(id).then(load)} />
          <ItemForm onCreated={load} />
        </section>

        <AgentChat />
      </main>
    </div>
  );
}
