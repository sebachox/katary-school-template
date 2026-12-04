import { useState, type FormEvent } from "react";
import { api } from "../api";
import type { NewItem } from "../types";
import { PlusIcon } from "./Icons";

const categories = ["Corte", "Barba", "Combo", "Tratamiento"];
const empty: NewItem = { name: "", description: "", category: "Corte", price: 0, durationMinutes: 30 };

export function ItemForm({ onCreated }: { onCreated: () => void }) {
  const [form, setForm] = useState<NewItem>(empty);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await api.createItem(form);
      setForm(empty);
      onCreated();
    } catch (err) {
      setError(err instanceof Error ? `No se pudo guardar: ${err.message}` : "No se pudo guardar. Inténtalo de nuevo.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <details className="panel">
      <summary>
        <PlusIcon /> Panel del barbero: agregar servicio
      </summary>
      <form className="form" onSubmit={submit}>
        <label>
          Nombre
          <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        </label>
        <label>
          Categoría
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            {categories.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </label>
        <label className="full">
          Descripción
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </label>
        <label>
          Precio (COP)
          <input
            type="number"
            min={0}
            step={1000}
            inputMode="numeric"
            value={form.price || ""}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
            required
          />
        </label>
        <label>
          Duración (minutos)
          <input
            type="number"
            min={5}
            step={5}
            inputMode="numeric"
            value={form.durationMinutes || ""}
            onChange={(e) => setForm({ ...form, durationMinutes: Number(e.target.value) })}
            required
          />
        </label>
        {error && (
          <p className="error full" role="alert">
            {error}
          </p>
        )}
        <button className="primary full" disabled={saving}>
          {saving ? "Guardando…" : "Guardar servicio"}
        </button>
      </form>
    </details>
  );
}
