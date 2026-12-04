import { useState, type FormEvent } from "react";
import { api } from "../api";
import { config } from "../config";
import type { ChatMessage } from "../types";
import { SendIcon } from "./Icons";

export function AgentChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: "assistant", content: `¡Hola! Soy ${config.agentName}, el asistente de ${config.brandName}. ¿En qué te ayudo?` },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;
    const next: ChatMessage[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setThinking(true);
    setError(null);
    try {
      // El primer mensaje es el saludo local: no lo enviamos al modelo.
      const { reply } = await api.askAgent(next.slice(1));
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error desconocido");
    } finally {
      setThinking(false);
    }
  };

  return (
    <aside className="chat" id="asistente" aria-labelledby="titulo-chat">
      <div className="chat-head">
        <h2 id="titulo-chat">Pregúntale a {config.agentName}</h2>
        <p className="chat-sub">Te recomienda un servicio según tu estilo, tu tiempo y tu presupuesto.</p>
      </div>
      <div className="messages" aria-live="polite">
        {messages.map((m, i) => (
          <p key={i} className={`bubble ${m.role}`}>
            {m.content}
          </p>
        ))}
        {thinking && <p className="bubble assistant muted">Pensando…</p>}
      </div>
      {error && (
        <p className="error" role="alert">
          {error}
        </p>
      )}
      <form onSubmit={send} className="chat-form">
        <input
          aria-label={`Mensaje para ${config.agentName}`}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ej: tengo 30 minutos y quiero arreglarme la barba"
        />
        <button className="primary icon-text" disabled={thinking || !input.trim()} aria-label="Enviar mensaje">
          <SendIcon />
        </button>
      </form>
    </aside>
  );
}
