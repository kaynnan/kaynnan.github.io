export type Lang = "pt" | "en";

const email = "kaynnanx1@gmail.com";

export const copy = {
  pt: {
    nav: {
      about: "Sobre",
      projects: "Projetos",
      posts: "Artigos",
      contact: "Contato",
    },
    hero: {
      eyebrow: "Fundador da NEXUS SOLUTIONS · Engenheiro Full Stack",
      founderBadge: "Kaynnan Bardauil Lemes · Fundador da NEXUS SOLUTIONS",
      availability: "Disponível para novos projetos B2B",
      title: "Arquitetura que roda em produção.",
      intro:
        "Sou Kaynnan, engenheiro de software full stack e fundador da NEXUS SOLUTIONS. Entrego plataformas SaaS, automações e Odoo ERP em produção para empresas no Brasil e em Angola.",
      ctaQuote: "Solicitar Orçamento",
      ctaProjects: "Ver Projetos",
    },
    grid: {
      cards: [
        {
          id: 1,
          title:
            "Construo sistemas que rodam em produção, não slides que só parecem bons.",
          description: "",
        },
        {
          id: 2,
          title:
            "Oito anos desenvolvendo software, cinco com Python e Odoo v14 a v18.",
          description: "",
        },
        {
          id: 3,
          title: "Minha stack",
          description: "Odoo, Python, React, Node, PostgreSQL e Docker.",
        },
        {
          id: 4,
          title: "Especialista Odoo e contribuidor da OCA.",
          description: "",
        },
        {
          id: 5,
          title:
            "Evoluindo o IntegraMais, plataforma de gestão para o Guarda Mirim.",
          description: "Laravel, React, Docker, CI/CD e AWS.",
        },
        {
          id: 6,
          title: "Quer iniciar um projeto comigo?",
          description: "",
        },
      ],
    },
    experience: {
      heading: "Minha experiência",
      cards: [
        {
          id: 1,
          title: "Fundador – NEXUS SOLUTIONS",
          desc: "Arquitetura de software, plataformas SaaS, automações e Odoo ERP em produção. Entregas para o Brasil e Angola, com foco em B2B e compliance fiscal.",
        },
        {
          id: 2,
          title: "Desenvolvedor Odoo Sênior – TIS",
          desc: "Dezembro de 2025 – atual. Relatórios regulatórios ARSEG, integrações SOAP e releases versionadas para o mercado angolano. Odoo v14–v18, Python e PostgreSQL.",
        },
        {
          id: 3,
          title: "Desenvolvedor Full Stack Odoo – Escodoo",
          desc: "Março de 2023 – outubro de 2026. Módulos customizados de vendas, estoque, contabilidade e MRP, integrações em tempo real e migrações de versão com padrões OCA.",
        },
        {
          id: 4,
          title: "Instrutor de Robótica – Colégio Objetivo",
          desc: "Janeiro de 2022 – novembro de 2024. Ensino de robótica e programação, transformando hardware e código em projetos funcionais para os alunos.",
        },
      ],
    },
    solutions: {
      heading: "Pilares de solução",
      pillars: [
        {
          title: "Plataformas SaaS & PWA",
          des: "Produtos web escaláveis com React, Next.js, Node.js e PostgreSQL. Isolamento de dados por tenant, conformidade com a LGPD e pagamentos recorrentes.",
          tags: ["React", "Next.js", "Node.js", "PostgreSQL", "LGPD"],
        },
        {
          title: "Odoo ERP & Compliance Fiscal",
          des: "Módulos customizados, migrações de versão v14–v18, NF-e, NFS-e, CNAB e tuning de PostgreSQL para operações fiscais em produção.",
          tags: ["Odoo", "Python", "PostgreSQL", "NF-e", "CNAB"],
        },
        {
          title: "Automações, APIs & IA",
          des: "Fluxos em n8n, agentes de IA, web scraping, webhooks e integrações em tempo real que conectam seus sistemas sem trabalho manual.",
          tags: ["n8n", "IA", "APIs", "Webhooks", "Scraping"],
        },
      ],
    },
    projects: {
      heading: "Projetos em destaque",
      ctaSimilar: "Solicitar projeto similar",
      subject: "Projeto similar",
      list: [
        {
          id: 1,
          title: "Motor de relatórios ARSEG",
          des: "Motor Odoo que gera portfolios regulatórios a partir de lançamentos contábeis, incluindo margem de solvência, resultado técnico por ramo e imobilizado.",
          tags: ["Odoo", "Python", "PostgreSQL"],
        },
        {
          id: 2,
          title: "CBS/IBS em notas de serviço",
          des: "Habilitação do módulo da reforma tributária para incluir CBS/IBS no payload AvaTax e rastreamento de rejeição de NFS-e por campo municipal vazio no XML.",
          tags: ["Odoo", "Python", "Next.js"],
        },
        {
          id: 3,
          title: "IntegraMais – Guarda Mirim",
          des: "Plataforma de gestão de recrutamento de aprendizes, folha de pagamento, cota social, avaliação de empresas parceiras e notificações, entregue em 12 fases com CI/CD.",
          tags: ["React", "Next.js", "Docker", "AWS"],
        },
        {
          id: 4,
          title: "Migrações Odoo v14 a v18",
          des: "Migrações de versão com padrões OCA, tuning de PostgreSQL e integrações que sobrevivem a atualizações, para clientes no Brasil e em Angola.",
          tags: ["Odoo", "PostgreSQL", "Docker"],
        },
      ],
    },
    clients: { heading: "Tecnologias que uso" },
    posts: {
      heading: "Escrevo sobre o que construo",
      cta: "Ler no LinkedIn",
    },
    footer: {
      heading: "Pronto para levar seus sistemas ao próximo nível?",
      intro:
        "Aberto a projetos B2B, contratos de longo prazo e consultoria. Envie o contexto e respondo com um plano, prazo e orçamento.",
      cta: "Vamos conversar",
      copyright: "Copyright © 2026 Kaynnan Bardauil Lemes",
      signature:
        "NEXUS SOLUTIONS LICENCIAMENTO DE SOFTWARES LTDA · CNPJ 64.001.620/0001-28",
      email,
    },
  },
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      posts: "Posts",
      contact: "Contact",
    },
    hero: {
      eyebrow: "Founder of NEXUS SOLUTIONS · Full Stack Engineer",
      founderBadge: "Kaynnan Bardauil Lemes · Founder of NEXUS SOLUTIONS",
      availability: "Available for new B2B projects",
      title: "Architecture that runs in production.",
      intro:
        "I am Kaynnan, a full stack software engineer and founder of NEXUS SOLUTIONS. I deliver SaaS platforms, automation and production Odoo ERP for companies in Brazil and Angola.",
      ctaQuote: "Request a Quote",
      ctaProjects: "See Projects",
    },
    grid: {
      cards: [
        {
          id: 1,
          title: "I build systems that run in production, not slides that only look good.",
          description: "",
        },
        {
          id: 2,
          title: "Eight years building software, five with Python and Odoo v14 to v18.",
          description: "",
        },
        {
          id: 3,
          title: "My tech stack",
          description: "Odoo, Python, React, Node, PostgreSQL and Docker.",
        },
        {
          id: 4,
          title: "Odoo specialist and OCA contributor.",
          description: "",
        },
        {
          id: 5,
          title: "Currently evolving IntegraMais, a management platform for Guarda Mirim.",
          description: "Laravel, React, Docker, CI/CD and AWS.",
        },
        {
          id: 6,
          title: "Do you want to start a project together?",
          description: "",
        },
      ],
    },
    experience: {
      heading: "My work experience",
      cards: [
        {
          id: 1,
          title: "Founder – NEXUS SOLUTIONS",
          desc: "Software architecture, SaaS platforms, automation and production Odoo ERP. Deliveries for Brazil and Angola, focused on B2B and fiscal compliance.",
        },
        {
          id: 2,
          title: "Senior Odoo Developer – TIS",
          desc: "Dec 2025 – present. ARSEG regulatory reporting, SOAP integrations and versioned releases for the Angolan market. Odoo v14–v18, Python and PostgreSQL.",
        },
        {
          id: 3,
          title: "Full Stack Odoo Developer – Escodoo",
          desc: "Mar 2023 – Oct 2026. Custom modules for sales, inventory, accounting and MRP, real-time integrations and version migrations with OCA standards.",
        },
        {
          id: 4,
          title: "Robotics Instructor – Colégio Objetivo",
          desc: "Jan 2022 – Nov 2024. Taught robotics and programming, turning hardware and code into working projects for students.",
        },
      ],
    },
    solutions: {
      heading: "Solution pillars",
      pillars: [
        {
          title: "SaaS & PWA Platforms",
          des: "Scalable web products with React, Next.js, Node.js and PostgreSQL. Tenant data isolation, LGPD compliance and recurring payments.",
          tags: ["React", "Next.js", "Node.js", "PostgreSQL", "LGPD"],
        },
        {
          title: "Odoo ERP & Fiscal Compliance",
          des: "Custom modules, v14–v18 migrations, NF-e, NFS-e, CNAB and PostgreSQL tuning for fiscal operations in production.",
          tags: ["Odoo", "Python", "PostgreSQL", "NF-e", "CNAB"],
        },
        {
          title: "Automation, APIs & AI",
          des: "n8n workflows, AI agents, web scraping, webhooks and real-time integrations that connect your systems without manual work.",
          tags: ["n8n", "AI", "APIs", "Webhooks", "Scraping"],
        },
      ],
    },
    projects: {
      heading: "Featured projects",
      ctaSimilar: "Request a similar project",
      subject: "Similar project",
      list: [
        {
          id: 1,
          title: "ARSEG reporting engine",
          des: "Odoo engine that generates regulatory workbooks from accounting entries, including solvency margin, technical result by branch and fixed asset sheets.",
          tags: ["Odoo", "Python", "PostgreSQL"],
        },
        {
          id: 2,
          title: "CBS/IBS on service invoices",
          des: "Enabled the fiscal reform module so the AvaTax payload carries CBS/IBS taxes, and traced an NFS-e rejection to an empty municipal tax field in the XML.",
          tags: ["Odoo", "Python", "Next.js"],
        },
        {
          id: 3,
          title: "IntegraMais – Guarda Mirim",
          des: "Management platform for apprentice recruitment, payroll, social quota, partner evaluations and notifications, delivered in 12 RFC-driven phases with CI/CD.",
          tags: ["React", "Next.js", "Docker", "AWS"],
        },
        {
          id: 4,
          title: "Odoo v14 to v18 migrations",
          des: "Version migrations with OCA standards, PostgreSQL tuning and integrations that survive a version bump, for clients in Brazil and Angola.",
          tags: ["Odoo", "PostgreSQL", "Docker"],
        },
      ],
    },
    clients: { heading: "Technologies I work with" },
    posts: {
      heading: "Writing about what I build",
      cta: "Read on LinkedIn",
    },
    footer: {
      heading: "Ready to take your systems to the next level?",
      intro:
        "Open to B2B projects, long-term contracts and consulting. Send the context and I will reply with a plan, a timeline and a price.",
      cta: "Let's get in touch",
      copyright: "Copyright © 2026 Kaynnan Bardauil Lemes",
      signature:
        "NEXUS SOLUTIONS LICENCIAMENTO DE SOFTWARES LTDA · CNPJ 64.001.620/0001-28",
      email,
    },
  },
};

export type Copy = (typeof copy)["pt"];
