import { useMemo, useState } from "react";
import type { Item } from "../types";
import { ClockIcon, TrashIcon } from "./Icons";

const money = new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 });

type Props = { items: Item[]; loading: boolean; onDelete: (id: number) => void };

export function ItemList({ items, loading, onDelete }: Props) {
  const [filter, setFilter] = useState<string>("Todos");

  const categories = useMemo(() => ["Todos", ...new Set(items.map((i) => i.category).filter(Boolean))], [items]);
  const visible = filter === "Todos" ? items : items.filter((i) => i.category === filter);

  // Regla de agenda: al menos 60 min, redondeada a bloques de 15.
  const scale = Math.max(60, Math.ceil(Math.max(0, ...items.map((i) => i.durationMinutes)) / 15) * 15);
  const ticks = Array.from({ length: scale / 15 - 1 }, (_, i) => (i + 1) * 15);

  if (loading) {
    return (
      <ul className="services" aria-busy="true" aria-label="Cargando servicios">
        {[0, 1, 2].map((n) => (
          <li key={n} className="service skeleton" />
        ))}
      </ul>
    );
  }

  if (!items.length) return <p className="empty">Todavía no hay servicios. Agrega el primero desde el panel del barbero.</p>;

  return (
    <>
      <div className="filters" role="group" aria-label="Filtrar por categoría">
        {categories.map((c) => (
          <button key={c} className="chip" aria-pressed={filter === c} onClick={() => setFilter(c)}>
            {c}
          </button>
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="empty">
          No hay servicios en «{filter}».{" "}
          <button className="text-link" onClick={() => setFilter("Todos")}>
            Ver todos
          </button>
        </p>
      ) : (
        <ul className="services" key={filter}>
          {visible.map((item) => (
            <li key={item.id} className="service">
              <div className="service-head">
                <span className="category">{item.category}</span>
                <h3>{item.name}</h3>
                {item.description && <p className="desc">{item.description}</p>}
              </div>

              <div className="service-numbers">
                <span className="price">{money.format(item.price)}</span>
                <span className="minutes">
                  <ClockIcon /> {item.durationMinutes} min
                </span>
              </div>

              <div className="timebar" role="img" aria-label={`Ocupa ${item.durationMinutes} de ${scale} minutos en la agenda`}>
                <span className="timebar-fill" style={{ width: `${Math.min(item.durationMinutes / scale, 1) * 100}%` }} />
                {ticks.map((t) => (
                  <span key={t} className="tick" style={{ left: `${(t / scale) * 100}%` }} />
                ))}
              </div>

              <button
                className="icon-button delete"
                aria-label={`Eliminar ${item.name}`}
                title="Eliminar servicio"
                onClick={() => {
                  if (confirm(`¿Eliminar «${item.name}»?`)) onDelete(item.id);
                }}
              >
                <TrashIcon />
              </button>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
