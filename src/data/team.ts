import type { TeamMember } from "@/types/domain";

function slugify(s: string) {
  return s
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "") 
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const RAW: Omit<TeamMember, "id">[] = [
  {
    nome: "Lorena Steinwascher",
    rm: "561712",
    foto: "/img/foto1.jpeg",
    bio:
      "Responsável por todo o desenvolvimento da aplicação, atuando no front-end e back-end. Conduziu a análise de sistemas, estrutura lógica e integração das funcionalidades.",
    gh: "https://github.com/lorenasteinwascher",
    li: "https://linkedin.com/in/lorenasteinwascher/",
  },
  {
    nome: "Laura Elvira",
    rm: "562204",
    foto: "/img/foto2.jpeg",
    bio:
      "Atua no levantamento de dados, documentação técnica e apoio na implementação do front-end. Contribui com a organização geral do projeto e tarefas no Trello.",
    gh: "https://github.com/lauraelviraa",
    li: "https://www.linkedin.com/in/laura-elviraa-879351365/",
  },
  {
    nome: "Isabelly Romano",
    rm: "564217",
    foto: "/img/foto3.jpeg",
    bio:
      "Criação de elementos visuais, organização de conteúdos e revisão textual. Apoio à documentação e comunicação do projeto.",
    gh: "https://github.com/isaromano",
    li: "https://www.linkedin.com/in/isabelly-romano-tempesta-85843b2b7/",
  },
];

export const TEAM: TeamMember[] = RAW.map((m) => ({ id: slugify(m.nome), ...m }));
