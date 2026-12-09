export type Post = {
  id: number;
  title: string;
  excerpt: string;
  url: string;
  tags: string[];
  date: string;
};

export const posts: Post[] = [
  {
    id: 1,
    title: "12 fases, RFCs e ADRs: evolução técnica do IntegraMais",
    excerpt:
      "Uma semana de evoluções em Laravel e React na plataforma de gestão da Guarda Mirim: aprendiz, financeiro, comunicação, segurança em ADRs, stack Docker, CI/CD e deploy no Coolify.",
    url: "https://lnkd.in/p/diyS4urx",
    tags: ["Laravel", "React", "Docker", "Arquitetura", "DevOps"],
    date: "2026-12",
  },
];
