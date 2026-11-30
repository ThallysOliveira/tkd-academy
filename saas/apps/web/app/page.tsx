const studyCards = [
  { title: 'Simulados e graduações', description: 'Revise o conteúdo da apostila e prepare-se para o próximo exame.' },
  { title: 'Técnicas e Poomsae', description: 'Estude os movimentos com diagramas, mapas de pegadas e vídeos.' },
  { title: 'Prova oral e visual', description: 'Cinco questões de faixa branca para crianças responderem com áudio e desenhos.' },
];

const studyPortal = 'https://tkdacademyv2.vercel.app/';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f4f7fa]">
      <header className="border-b border-slate-200 bg-white">
        <nav aria-label="Navegação principal" className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4 sm:px-8">
          <a href="/" className="text-xl font-black tracking-tight text-[#14243b]">TKD Academy</a>
          <div className="flex flex-wrap items-center gap-4 text-sm font-semibold">
            <a href="#estudos" className="hover:underline">Estudos</a>
            <a href="#gestao" className="hover:underline">Gestão da academia</a>
          </div>
        </nav>
      </header>

      <main id="inicio" className="mx-auto max-w-6xl px-5 py-7 sm:px-8 sm:py-12">
        <section aria-labelledby="hero-title" className="overflow-hidden rounded-3xl bg-[#14243b] text-white">
          <div className="max-w-3xl p-7 sm:p-12 lg:p-16">
            <h1 id="hero-title" className="text-4xl font-black leading-tight tracking-tight sm:text-6xl">
              Estudo e gestão para academias de Taekwondo
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-200 sm:text-lg">
              Prepare seus alunos para a próxima faixa e organize os cadastros da sua academia.
            </p>
            <a href={studyPortal} className="mt-7 inline-flex min-h-12 items-center rounded-xl bg-[#ffdf00] px-5 py-3 font-bold text-[#14243b] hover:bg-yellow-300">
              Acessar portal de estudos <span aria-hidden="true" className="ml-3">→</span>
            </a>
          </div>
          <div aria-hidden="true" className="grid h-2 grid-cols-6">
            {['#fff', '#ffdf00', '#28a065', '#2563eb', '#cd2e3a', '#080f1b'].map(color =>
              <span key={color} style={{ backgroundColor: color }} />,
            )}
          </div>
        </section>

        <section id="estudos" className="mt-10 scroll-mt-6" aria-labelledby="study-title">
          <h2 id="study-title" className="text-2xl font-bold tracking-tight sm:text-3xl">Portal de estudos</h2>
          <ul className="mt-5 grid gap-4 md:grid-cols-3">
            {studyCards.map(card => (
              <li key={card.title} className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                <h3 className="text-lg font-bold">{card.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{card.description}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="gestao" className="mt-8 scroll-mt-6 rounded-2xl border border-slate-200 bg-white p-5 sm:p-7" aria-labelledby="management-title">
          <h2 id="management-title" className="text-xl font-bold">Gestão da academia</h2>
          <p className="mt-2 max-w-2xl leading-relaxed text-slate-600">
            Entre com sua conta para consultar as academias vinculadas ao seu perfil.
          </p>
          <a href="/gestao" className="mt-4 inline-flex rounded-xl bg-[#14243b] px-5 py-3 font-bold text-white">Acessar gestão</a>
        </section>
      </main>
      <footer className="mx-auto max-w-6xl px-5 pb-8 text-sm text-slate-600 sm:px-8">TKD Academy · Thallys Oliveira</footer>
    </div>
  );
}
