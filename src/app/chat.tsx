"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./icons";

type Msg = { de: "eu" | "bot"; texto: string };

const respostas: [RegExp, string][] = [
  [/banho|tosa/i, "Banho e tosa: agende pelo WhatsApp, atendemos de seg a sáb, 8h às 19h."],
  [/veterin|vacina|consulta/i, "Temos consultas, vacinas e check-ups. Quer marcar um horário?"],
  [/hotel|hosped/i, "O hotelzinho tem rotina de passeios e fotos diárias para você."],
  [/hor[aá]rio|endere|onde/i, "Rua dos Pets, 123 – Centro. Seg a sáb, das 8h às 19h."],
];

function responder(t: string) {
  return respostas.find(([r]) => r.test(t))?.[1] ?? "Posso ajudar com banho, veterinário, hotel e horários. Pergunte!";
}

export default function Chat() {
  const [aberto, setAberto] = useState(false);
  const [texto, setTexto] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([{ de: "bot", texto: "Olá! Como posso ajudar?" }]);
  const fim = useRef<HTMLDivElement>(null);

  useEffect(() => {
    fim.current?.scrollIntoView({ block: "end" });
  }, [msgs, aberto]);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setMsgs((m) => [...m, { de: "eu", texto: t }, { de: "bot", texto: responder(t) }]);
    setTexto("");
  }

  return (
    <div
      className="fixed bottom-4 right-4 z-20"
      onKeyDown={(e) => {
        if (e.key === "Escape") setAberto(false);
      }}
    >
      {aberto && (
        <section
          id="chat-painel"
          aria-label="Chat de atendimento"
          className="mb-3 flex h-96 w-[min(18rem,calc(100vw-2rem))] flex-col rounded-3xl border border-line bg-background shadow-xl"
        >
          <div role="log" aria-live="polite" className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-2xl px-3 py-2 text-base ${
                  m.de === "eu" ? "ml-auto bg-brand text-white" : "bg-surface text-foreground"
                }`}
              >
                {m.texto}
              </p>
            ))}
            <div ref={fim} />
          </div>
          <form onSubmit={enviar} className="flex gap-2 border-t border-line p-2">
            <label htmlFor="chat-texto" className="sr-only">
              Digite sua dúvida
            </label>
            <input
              id="chat-texto"
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite sua dúvida"
              autoComplete="off"
              className="min-h-11 min-w-0 flex-1 rounded-full border border-line bg-transparent px-4 text-base placeholder:text-muted"
            />
            <button
              type="submit"
              aria-label="Enviar mensagem"
              className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-brand text-white transition-colors duration-200 hover:bg-brand-dark"
            >
              <Icon name="enviar" className="size-5" />
            </button>
          </form>
        </section>
      )}
      <button
        type="button"
        onClick={() => setAberto(!aberto)}
        aria-label={aberto ? "Fechar chat" : "Abrir chat"}
        aria-expanded={aberto}
        aria-controls="chat-painel"
        className="ml-auto flex size-14 cursor-pointer items-center justify-center rounded-full bg-brand text-white shadow-lg transition-colors duration-200 hover:bg-brand-dark"
      >
        <Icon name={aberto ? "fechar" : "chat"} className="size-6" />
      </button>
    </div>
  );
}
