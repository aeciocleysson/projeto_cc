import Image from "next/image";
import Chat from "./chat";

const nav = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#contato", label: "Contato" },
];

const servicos = [
  {
    icone: "🛁",
    titulo: "Banho e tosa",
    texto: "Higiene e cuidado com produtos suaves, para deixar seu pet limpo e cheiroso.",
  },
  {
    icone: "🩺",
    titulo: "Veterinário",
    texto: "Consultas, vacinas e check-ups com profissionais que amam animais.",
  },
  {
    icone: "🏨",
    titulo: "Hotelzinho",
    texto: "Hospedagem com carinho e rotina de passeios enquanto você viaja.",
  },
  {
    icone: "🦴",
    titulo: "Loja e rações",
    texto: "Rações, petiscos, brinquedos e acessórios das melhores marcas.",
  },
];

const galeria = [
  { foto: "/pets/mel.jpg", nome: "Mel", legenda: "Golden depois do banho", alt: "Cachorro golden retriever" },
  { foto: "/pets/mimi.jpg", nome: "Mimi", legenda: "Gata no hotelzinho", alt: "Gato doméstico de frente" },
  { foto: "/pets/thor.jpg", nome: "Thor", legenda: "Passeio da tarde", alt: "Cachorro correndo com uma bola" },
  { foto: "/pets/bolinha.jpg", nome: "Bolinha", legenda: "Check-up em dia", alt: "Coelho sobre a grama" },
  { foto: "/pets/loro.jpg", nome: "Loro", legenda: "Visita ao veterinário", alt: "Arara-azul" },
];

const numeros = [
  { valor: "10+", rotulo: "anos de história" },
  { valor: "5 mil", rotulo: "pets atendidos" },
  { valor: "4,9", rotulo: "nota dos clientes" },
];

const depoimentos = [
  {
    nome: "Mariana, tutora da Mel",
    texto: "A Mel volta do banho radiante! Equipe super atenciosa e o preço é justo.",
  },
  {
    nome: "Carlos, tutor do Thor",
    texto: "Deixei o Thor no hotelzinho e recebi fotos o dia todo. Voltarei sempre.",
  },
  {
    nome: "Fernanda, tutora do Bolinha",
    texto: "Atendimento veterinário excelente, explicaram tudo com paciência.",
  },
];

const whatsapp = "https://wa.me/5511999999999";

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-black/5 bg-background/90 backdrop-blur dark:border-white/10">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-4">
          <a href="#" className="text-xl font-bold text-brand">
            🐾 Pet Amigo
          </a>
          <nav className="flex gap-5 text-sm font-medium">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="hover:text-brand">
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <section className="bg-amber-50 dark:bg-zinc-900">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center sm:py-28">
            <p className="text-6xl" aria-hidden>
              🐶🐱
            </p>
            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl">
              Cuidado e carinho para o seu melhor amigo
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-lg text-zinc-600 dark:text-zinc-400">
              Banho, tosa, veterinário e tudo o que seu pet precisa em um só lugar.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href="#contato"
                className="rounded-full bg-brand px-6 py-3 font-semibold text-white transition-colors hover:bg-brand-dark"
              >
                Agendar banho e tosa
              </a>
              <a
                href="#servicos"
                className="rounded-full border border-brand px-6 py-3 font-semibold text-brand transition-colors hover:bg-brand/10"
              >
                Ver serviços
              </a>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <h2 className="text-center text-3xl font-bold">Nossos serviços</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((s) => (
              <article
                key={s.titulo}
                className="rounded-2xl border border-black/10 p-6 transition-shadow hover:shadow-lg dark:border-white/15"
              >
                <p className="text-4xl" aria-hidden>
                  {s.icone}
                </p>
                <h3 className="mt-4 text-lg font-semibold">{s.titulo}</h3>
                <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{s.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <h2 className="text-center text-3xl font-bold">Galeria de pets</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
            {galeria.map((p) => (
              <figure key={p.nome} className="overflow-hidden rounded-2xl border border-black/10 dark:border-white/15">
                <div className="relative aspect-square">
                  <Image src={p.foto} alt={p.alt} fill sizes="(min-width: 768px) 200px, 50vw" className="object-cover" />
                </div>
                <figcaption className="p-3 text-center">
                  <p className="font-semibold">{p.nome}</p>
                  <p className="text-xs text-zinc-600 dark:text-zinc-400">{p.legenda}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-zinc-500">
            Fotos: Wikimedia Commons, licença{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              className="underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY-SA
            </a>
            .
          </p>
        </section>

        <section id="sobre" className="scroll-mt-16 bg-amber-50 dark:bg-zinc-900">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-center text-3xl font-bold">Sobre a PetAmigo</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-zinc-600 dark:text-zinc-400">
              Somos apaixonados por animais. Nossa equipe trata cada pet como parte da família,
              com atendimento humano, ambiente seguro e produtos de qualidade.
            </p>
            <dl className="mt-10 grid gap-6 text-center sm:grid-cols-3">
              {numeros.map((n) => (
                <div key={n.rotulo}>
                  <dt className="text-4xl font-bold text-brand">{n.valor}</dt>
                  <dd className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{n.rotulo}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-bold">Quem confia na gente</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {depoimentos.map((d) => (
              <figure
                key={d.nome}
                className="rounded-2xl border border-black/10 p-6 dark:border-white/15"
              >
                <blockquote className="text-zinc-700 dark:text-zinc-300">“{d.texto}”</blockquote>
                <figcaption className="mt-4 text-sm font-semibold">{d.nome}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="contato" className="scroll-mt-16 bg-brand text-white">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <h2 className="text-3xl font-bold">Agende uma visita</h2>
            <p className="mt-3 text-white/90">Fale com a gente e marque o horário do seu pet.</p>
            <ul className="mt-8 space-y-1 text-white/90">
              <li>📍 Rua dos Pets, 123 – Centro</li>
              <li>📞 (11) 99999-9999</li>
              <li>🕘 Seg a sáb, das 8h às 19h</li>
            </ul>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-white px-6 py-3 font-semibold text-brand-dark transition-colors hover:bg-amber-50"
            >
              Chamar no WhatsApp
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-black/5 py-6 text-center text-sm text-zinc-500 dark:border-white/10">
        © 2026 Pet Amigo. Todos os direitos reservados.
      </footer>
      <Chat />
    </>
  );
}
