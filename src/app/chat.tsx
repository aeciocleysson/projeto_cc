"use client";

import { useState } from "react";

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
  const [msgs, setMsgs] = useState<Msg[]>([{ de: "bot", texto: "Olá! 🐾 Como posso ajudar?" }]);

  function enviar(e: React.FormEvent) {
    e.preventDefault();
    const t = texto.trim();
    if (!t) return;
    setMsgs((m) => [...m, { de: "eu", texto: t }, { de: "bot", texto: responder(t) }]);
    setTexto("");
  }

  return (
    <div className="fixed bottom-4 right-4 z-20">
      {aberto && (
        <div className="mb-3 flex h-96 w-72 flex-col rounded-2xl border border-black/10 bg-background shadow-xl dark:border-white/15">
          <div className="flex-1 space-y-2 overflow-y-auto p-3 text-sm">
            {msgs.map((m, i) => (
              <p
                key={i}
                className={`max-w-[85%] rounded-xl px-3 py-2 ${m.de === "eu" ? "ml-auto bg-brand text-white" : "bg-amber-100 text-zinc-800"}`}
              >
                {m.texto}
              </p>
            ))}
          </div>
          <form onSubmit={enviar} className="flex gap-2 border-t border-black/10 p-2 dark:border-white/15">
            <input
              value={texto}
              onChange={(e) => setTexto(e.target.value)}
              placeholder="Digite sua dúvida"
              className="min-w-0 flex-1 rounded-full border border-black/10 bg-transparent px-3 py-1 text-sm"
            />
            <button className="rounded-full bg-brand px-3 text-sm font-semibold text-white">Enviar</button>
          </form>
        </div>
      )}
      <button
        onClick={() => setAberto(!aberto)}
        aria-label="Abrir chat"
        className="ml-auto block rounded-full bg-brand px-4 py-3 text-xl text-white shadow-lg"
      >
        {aberto ? "✕" : "💬"}
      </button>
    </div>
  );
}
