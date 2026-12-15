import Image from "next/image";
import Chat from "./chat";
import { Icon, Paw, type IconName } from "./icons";

const nav = [
  { href: "#servicos", label: "Serviços" },
  { href: "#sobre", label: "Sobre" },
  { href: "#como-chegar", label: "Como chegar" },
  { href: "#contato", label: "Contato" },
];

const servicos: { icone: IconName; titulo: string; texto: string }[] = [
  {
    icone: "banho",
    titulo: "Banho e tosa",
    texto: "Higiene e cuidado com produtos suaves, para deixar seu pet limpo e cheiroso.",
  },
  {
    icone: "veterinario",
    titulo: "Veterinário",
    texto: "Consultas, vacinas e check-ups com profissionais que amam animais.",
  },
  {
    icone: "hotel",
    titulo: "Hotelzinho",
    texto: "Hospedagem com carinho e rotina de passeios enquanto você viaja.",
  },
  {
    icone: "loja",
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

const endereco = "Rua Prefeito Vitor Fatin, 37 – Sabará, MG";
const mapaBusca = encodeURIComponent(endereco);

const chegada: { icone: IconName; titulo: string; texto: string }[] = [
  { icone: "local", titulo: "Endereço", texto: endereco },
  { icone: "relogio", titulo: "Horário", texto: "Seg a sáb, das 8h às 19h" },
];

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-center gap-x-4 px-6 py-2 sm:justify-between">
          <a href="#" className="flex min-h-11 items-center gap-2 text-xl font-extrabold text-brand">
            <Paw className="size-6" />
            Pet Amigo
          </a>
          <nav aria-label="Principal" className="flex flex-wrap justify-center gap-1 text-sm font-semibold sm:gap-3">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="flex min-h-11 items-center rounded-full px-3 transition-colors duration-200 hover:bg-surface hover:text-brand"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="conteudo" className="flex-1">
        <section className="bg-surface">
          <div className="mx-auto grid max-w-5xl items-center gap-10 px-6 py-16 md:grid-cols-2 md:py-24">
            <div className="text-center md:text-left">
              <p className="inline-flex items-center gap-2 rounded-full bg-care-soft px-4 py-1 text-sm font-bold text-care dark:bg-care/20 dark:text-teal-300">
                <Icon name="estrela" className="size-4" />
                Nota 4,9 entre os tutores
              </p>
              <h1 className="mt-5 text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
                Cuidado e carinho para o seu melhor amigo
              </h1>
              <p className="mt-4 max-w-xl text-lg text-muted md:max-w-md">
                Banho, tosa, veterinário e tudo o que seu pet precisa em um só lugar.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start">
                <a
                  href="#contato"
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-brand px-7 font-bold text-white shadow-clay transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-dark motion-reduce:transform-none"
                >
                  Agendar banho e tosa
                </a>
                <a
                  href="#servicos"
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full border-2 border-brand px-7 font-bold text-brand transition-colors duration-200 hover:bg-brand hover:text-white"
                >
                  Ver serviços
                </a>
              </div>
            </div>
            <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-[2.5rem] border-4 border-card shadow-clay">
              <Image
                src="/pets/mel.jpg"
                alt="Cachorro golden retriever depois do banho"
                fill
                priority
                sizes="(min-width: 768px) 384px, 90vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold">Nossos serviços</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {servicos.map((s) => (
              <article
                key={s.titulo}
                className="rounded-3xl border border-line bg-card p-6 shadow-clay transition-all duration-200 hover:-translate-y-1 motion-reduce:transform-none"
              >
                <span className="flex size-12 items-center justify-center rounded-2xl bg-care-soft text-care dark:bg-care/20 dark:text-teal-300">
                  <Icon name={s.icone} className="size-6" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{s.titulo}</h3>
                <p className="mt-2 text-base text-muted">{s.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="galeria" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold">Galeria de pets</h2>
          <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-5">
            {galeria.map((p) => (
              <figure key={p.nome} className="overflow-hidden rounded-3xl border border-line bg-card shadow-clay">
                <div className="relative aspect-square">
                  <Image src={p.foto} alt={p.alt} fill sizes="(min-width: 768px) 200px, 50vw" className="object-cover" />
                </div>
                <figcaption className="p-3 text-center">
                  <p className="font-bold">{p.nome}</p>
                  <p className="text-sm text-muted">{p.legenda}</p>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 text-center text-sm text-muted">
            Fotos: Wikimedia Commons, licença{" "}
            <a
              href="https://creativecommons.org/licenses/by-sa/4.0/"
              className="underline underline-offset-2 hover:text-brand"
              target="_blank"
              rel="noopener noreferrer"
            >
              CC BY-SA
            </a>
            .
          </p>
        </section>

        <section id="sobre" className="scroll-mt-16 bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-20">
            <h2 className="text-center text-3xl font-extrabold">Sobre a PetAmigo</h2>
            <p className="mx-auto mt-4 max-w-2xl text-center text-lg text-muted">
              Somos apaixonados por animais. Nossa equipe trata cada pet como parte da família,
              com atendimento humano, ambiente seguro e produtos de qualidade.
            </p>
            <dl className="mt-10 grid gap-6 text-center sm:grid-cols-3">
              {numeros.map((n) => (
                <div key={n.rotulo} className="rounded-3xl border border-line bg-card p-6 shadow-clay">
                  <dt className="text-4xl font-extrabold text-brand">{n.valor}</dt>
                  <dd className="mt-1 text-base text-muted">{n.rotulo}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold">Quem confia na gente</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {depoimentos.map((d) => (
              <figure key={d.nome} className="rounded-3xl border border-line bg-card p-6 shadow-clay">
                <div className="flex gap-0.5 text-brand" role="img" aria-label="Nota 5 de 5">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Icon key={i} name="estrela" className="size-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-3">“{d.texto}”</blockquote>
                <figcaption className="mt-4 text-sm font-bold text-muted">{d.nome}</figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section id="como-chegar" className="mx-auto max-w-5xl scroll-mt-16 px-6 py-20">
          <h2 className="text-center text-3xl font-extrabold">Como chegar</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-3xl border border-line bg-card p-6 shadow-clay">
              <dl className="space-y-5">
                {chegada.map((c) => (
                  <div key={c.titulo}>
                    <dt className="flex items-center gap-2 font-bold">
                      <Icon name={c.icone} className="size-5 shrink-0 text-care dark:text-teal-300" />
                      {c.titulo}
                    </dt>
                    <dd className="mt-1 text-muted">{c.texto}</dd>
                  </div>
                ))}
              </dl>
              <a
                href={`https://www.google.com/maps/dir/?api=1&destination=${mapaBusca}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brand px-7 font-bold text-white transition-colors duration-200 hover:bg-brand-dark"
              >
                Traçar rota
                <span className="sr-only"> no Google Maps (abre em nova aba)</span>
              </a>
            </div>
            <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-clay md:col-span-2">
              <iframe
                src={`https://www.google.com/maps?q=${mapaBusca}&output=embed`}
                title={`Mapa com a localização: ${endereco}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-80 w-full border-0"
              />
            </div>
          </div>
        </section>

        <section id="contato" className="scroll-mt-16 bg-brand-dark text-white">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <h2 className="text-3xl font-extrabold">Agende uma visita</h2>
            <p className="mt-3 text-lg">Fale com a gente e marque o horário do seu pet.</p>
            <ul className="mx-auto mt-8 inline-block space-y-3 text-left">
              <li className="flex items-center gap-3">
                <Icon name="local" className="size-5 shrink-0" />
                {endereco}
              </li>
              <li className="flex items-center gap-3">
                <Icon name="telefone" className="size-5 shrink-0" />
                <a href="tel:+5511999999999" className="underline underline-offset-2">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Icon name="relogio" className="size-5 shrink-0" />
                Seg a sáb, das 8h às 19h
              </li>
            </ul>
            <div>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex min-h-12 cursor-pointer items-center gap-2 rounded-full bg-white px-7 font-bold text-brand-dark shadow-clay transition-all duration-200 hover:-translate-y-0.5 hover:bg-orange-50 motion-reduce:transform-none"
              >
                <Icon name="chat" className="size-5" />
                Chamar no WhatsApp
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6 text-center text-sm text-muted">
        © 2026 Pet Amigo. Todos os direitos reservados.
      </footer>
      <Chat />
    </>
  );
}
