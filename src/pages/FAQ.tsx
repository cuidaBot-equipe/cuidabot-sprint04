export default function FAQ() {
  const items = [
    {
      q: "Como os dados são carregados?",
      a: "Via fetch na API Java remota.",
    },
    {
      q: "Quais tecnologias foram usadas?",
      a: "React, Vite, TypeScript e TailwindCSS.",
    },
    {
      q: "Existe rota dinâmica?",
      a: "Sim, /integrantes/:id usando useParams.",
    },
    {
      q: "Como reportar problemas?",
      a: "Acesse a página Contato.",
    },
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <section className="rounded-3xl bg-gradient-to-b from-sky-50 to-white p-8 ring-1 ring-slate-200 shadow-sm mb-10">
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
          Perguntas Frequentes
        </h1>
        <p className="mt-2 text-slate-600 max-w-2xl">
          Tudo o que você precisa saber.
        </p>
      </section>

      <ul className="space-y-4">
        {items.map((item) => (
          <li
            key={item.q}
            className="rounded-2xl bg-white p-5 ring-1 ring-slate-200 shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          >
            <h3 className="text-lg font-semibold text-slate-900">{item.q}</h3>
            <p className="mt-1 text-slate-600">{item.a}</p>
          </li>
        ))}
      </ul>

      <p className="text-center text-sm text-slate-500 mt-10">
        Ainda com dúvidas? Visite a página{" "}
        <a href="/sobre" className="text-sky-700 underline">
          Sobre
        </a>{" "}
        ou fale com a equipe.
      </p>
    </main>
  );
}
