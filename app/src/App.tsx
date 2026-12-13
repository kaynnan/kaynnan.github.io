import { useEffect, useState } from "react";
import "./App.scss";

const A = "/assets";

type Lang = "pt" | "en";

type Experience = {
  icon: string;
  orbit: string;
  title: Record<Lang, string>;
  period: Record<Lang, string>;
  body: Record<Lang, string>;
  extra: Record<Lang, string>;
};

const experiences: Experience[] = [
  {
    icon: "k-symbol.svg",
    orbit: "5d777.svg",
    title: {
      pt: "Fundador · NEXUS SOLUTIONS",
      en: "Founder · NEXUS SOLUTIONS",
    },
    period: {
      pt: "Da arquitetura à entrega",
      en: "Discovery to delivery",
    },
    body: {
      pt: "Arquitetura de software, plataformas SaaS sob medida, automações inteligentes e consultoria técnica B2B.",
      en: "Software architecture, custom SaaS platforms, intelligent automation and B2B technical consulting.",
    },
    extra: {
      pt: "Liderando a NEXUS SOLUTIONS: transformação de requisitos de negócio em sistemas web escaláveis, integrações críticas e ambientes cloud prontos para produção.",
      en: "Leading NEXUS SOLUTIONS: turning business requirements into scalable web platforms, ERP integrations and production-ready cloud architectures.",
    },
  },
  {
    icon: "tech-odoo.svg",
    orbit: "5d777.svg",
    title: {
      pt: "Desenvolvedor Odoo Sênior · TIS",
      en: "Senior Odoo Developer · TIS",
    },
    period: {
      pt: "Dez 2025 – Atual",
      en: "Dec 2025 – Present",
    },
    body: {
      pt: "Relatórios regulatórios, integrações de seguros e automação de releases para o mercado angolano.",
      en: "Regulatory reporting, insurance integrations and release automation for the Angolan market.",
    },
    extra: {
      pt: "Odoo para Brasil e Angola: mapas regulatórios ARSEG, conectores SOAP/REST e deploys versionados com equipes distribuídas.",
      en: "Odoo for Brazil and Angola: ARSEG workbooks, SOAP/REST connectors and versioned releases with remote teams.",
    },
  },
  {
    icon: "tech-odoo.svg",
    orbit: "deb0e.svg",
    title: {
      pt: "Desenvolvedor Full Stack Odoo · Escodoo",
      en: "Full Stack Odoo Developer · Escodoo",
    },
    period: {
      pt: "Mar 2023 – Out 2026",
      en: "Mar 2023 – Oct 2026",
    },
    body: {
      pt: "Módulos customizados para vendas, estoque, contábil e MRP, integrações em tempo real e migrações de versão.",
      en: "Custom modules for sales, inventory, accounting and MRP, real-time integrations and version migrations.",
    },
    extra: {
      pt: "Odoo v14 a v18, padrões da comunidade OCA, tuning de PostgreSQL e integrações resilientes a upgrades.",
      en: "Odoo v14 to v18, OCA standards, PostgreSQL tuning and integrations that survive a version bump.",
    },
  },
  {
    icon: "4c9a8.png",
    orbit: "2ddc5.svg",
    title: {
      pt: "Instrutor de Robótica · Colégio Objetivo",
      en: "Robotics Teacher · Colégio Objetivo",
    },
    period: {
      pt: "Jan 2022 – Nov 2024",
      en: "Jan 2022 – Nov 2024",
    },
    body: {
      pt: "Ensino de robótica, Python e lógica de programação para mais de 200 alunos.",
      en: "Taught robotics, Python and programming logic to over 200 students.",
    },
    extra: {
      pt: "Desenvolvimento de aulas práticas conectando hardware e software, aprimorando a comunicação clara com públicos não técnicos.",
      en: "Built hands-on lessons connecting hardware and code, sharpening clear communication with non-technical stakeholders.",
    },
  },
];

const technologies: [string, string][] = [
  ["da1d2.png", "React"],
  ["tech-nextjs.svg", "Next.js"],
  ["20d7a.png", "JavaScript / TS"],
  ["aa109.png", "Node.js"],
  ["tech-python.svg", "Python"],
  ["tech-odoo.svg", "Odoo"],
  ["tech-postgresql.svg", "PostgreSQL"],
  ["tech-docker.svg", "Docker"],
  ["tech-aws.svg", "AWS"],
  ["1a7a3.png", "Express"],
  ["b4403.png", "MongoDB"],
  ["8a7e8.png", "CSS / SCSS"],
];

const satellites: [string, string][] = [
  ["42505.svg", "satellite satellite-1"],
  ["d3cbf.svg", "satellite satellite-2"],
  ["0bb40.svg", "satellite satellite-3"],
  ["0336d.svg", "satellite satellite-4"],
  ["c5eea.svg", "satellite satellite-5"],
  ["e7eb6.svg", "satellite satellite-6"],
  ["8acb5.svg", "satellite satellite-7"],
  ["80c6d.svg", "satellite satellite-8"],
  ["944bd.svg", "satellite satellite-9"],
  ["1d10a.svg", "satellite satellite-10"],
  ["9ec7b.svg", "satellite satellite-11"],
];

function ExperienceCard({ item, index, lang }: { item: Experience; index: number; lang: Lang }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <article className={`experience-card experience-card-${index + 1}`}>
      <div className="experience-art">
        <img className="experience-orbit" src={`${A}/${item.orbit}`} alt="" />
        <img className="experience-icon" src={`${A}/${item.icon}`} alt="" />
      </div>
      <div className="experience-copy">
        <span className="experience-period">{item.period[lang]}</span>
        <h3>{item.title[lang]}</h3>
        <p>{item.body[lang]}</p>
        {expanded && <p className="experience-extra">{item.extra[lang]}</p>}
        <button
          type="button"
          className="learn-button"
          aria-expanded={expanded}
          onClick={() => setExpanded((value) => !value)}
        >
          {expanded ? (lang === "pt" ? "VER MENOS" : "SHOW LESS") : lang === "pt" ? "DETALHES" : "LEARN MORE"}
        </button>
      </div>
    </article>
  );
}

function Project({
  reverse = false,
  image,
  imageClass = "",
  kicker,
  title,
  description,
  tags,
  ctaLabel,
}: {
  reverse?: boolean;
  image: string;
  imageClass?: string;
  kicker: string;
  title: string;
  description: string;
  tags: string[];
  ctaLabel: string;
}) {
  return (
    <article className={`project ${reverse ? "project-reverse" : ""}`}>
      <div className="project-copy">
        <p className="project-kicker">{kicker}</p>
        <h3>{title}</h3>
        <div className="project-description">{description}</div>
        <div className="project-tags">
          {tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
        <div className="project-actions">
          <a className="project-cta" href="#contact">
            {ctaLabel} →
          </a>
        </div>
      </div>
      <div className="project-visual">
        <img className={imageClass} src={`${A}/${image}`} alt={title} />
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lang, setLang] = useState<Lang>("pt");

  useEffect(() => {
    const closeMenu = () => setMenuOpen(false);
    window.addEventListener("hashchange", closeMenu);
    return () => window.removeEventListener("hashchange", closeMenu);
  }, []);

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#home" aria-label="NEXUS SOLUTIONS">
            <img src={`${A}/k-symbol.svg`} alt="NEXUS SOLUTIONS" />
            <div className="brand-text">
              <strong>NEXUS</strong>
              <span>SOLUTIONS</span>
            </div>
          </a>

          <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
            <a href="#home">{lang === "pt" ? "Início" : "Home"}</a>
            <a href="#about">{lang === "pt" ? "Sobre" : "About"}</a>
            <a href="#solutions">{lang === "pt" ? "Soluções" : "Solutions"}</a>
            <a href="#projects">{lang === "pt" ? "Projetos" : "Projects"}</a>
            <a href="#contact">{lang === "pt" ? "Contato" : "Contact"}</a>
            <button
              type="button"
              className="lang-toggle"
              onClick={() => setLang((prev) => (prev === "pt" ? "en" : "pt"))}
              aria-label="Alternar idioma"
            >
              {lang === "pt" ? "EN" : "PT"}
            </button>
          </nav>

          <button
            type="button"
            className="menu-button"
            aria-label="Toggle navigation"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero section-width">
          <div className="hero-intro">
            <div className="portrait-wrap">
              <img className="portrait-glow" src={`${A}/a50e1.svg`} alt="" />
              <img className="portrait portrait-symbol" src={`${A}/profile.jpeg`} alt="Kaynnan Bardauil Lemes" />
            </div>
            <img className="hello-arrow" src={`${A}/0f0ff.svg`} alt="" />
            <p className="hello">
              {lang === "pt" ? "Olá! Eu sou " : "Hello! I Am "}
              <span>Kaynnan Bardauil Lemes</span>
            </p>
            <div className="hero-statement">
              <div className="nexus-badge">
                <span className="dot" />
                {lang === "pt"
                  ? "NEXUS SOLUTIONS · DISPONÍVEL PARA PROJETOS"
                  : "NEXUS SOLUTIONS · AVAILABLE FOR PROJECTS"}
              </div>
              <p className="designer">
                {lang === "pt" ? "Engenheiro de Software & Fundador que" : "Software Engineer & Founder who"}
              </p>
              <h1>
                {lang === "pt" ? (
                  <>
                    Entrega sistemas que
                    <br />
                    rodam em <span>produção</span>.
                  </>
                ) : (
                  <>
                    Ships systems that
                    <br />
                    run in <span>production</span>.
                  </>
                )}
              </h1>
              <p className="cover-caption">
                {lang === "pt"
                  ? "Arquitetura limpa, velocidade de execução e código preparado para escalar."
                  : "Clean architecture, fast execution and code built to scale."}
              </p>
              <div className="hero-cta-group">
                <a className="btn-primary" href="#contact">
                  {lang === "pt" ? "Solicitar Orçamento" : "Start a Project"}
                </a>
                <a className="btn-secondary" href="#projects">
                  {lang === "pt" ? "Ver Cases em Produção" : "Explore Case Studies"}
                </a>
              </div>
            </div>
          </div>

          <div id="about" className="about">
            <h2>
              {lang === "pt" ? "Engenheiro de Software Full Stack." : "Full Stack Software Engineer."}
              <span className="cursor">|</span>
            </h2>
            <p className="designation">
              {lang === "pt" ? (
                <>
                  Fundador na <span className="company-gold">NEXUS SOLUTIONS</span> · Desenvolvedor Sênior na{" "}
                  <span className="company-cyan">TIS</span>
                </>
              ) : (
                <>
                  Founder at <span className="company-gold">NEXUS SOLUTIONS</span> · Senior Developer at{" "}
                  <span className="company-cyan">TIS</span>
                </>
              )}
            </p>
            <p className="bio">
              {lang === "pt"
                ? "Mais de 5 anos projetando e entregando plataformas SaaS, sistemas ERP (Odoo v14 a v18), automações e integrações críticas utilizadas diariamente por empresas no Brasil e em Angola. Na NEXUS SOLUTIONS, conduzo desde o levantamento técnico e arquitetura de banco de dados até a publicação em nuvem com alta segurança e performance."
                : "Over 5 years architecting and shipping SaaS platforms, ERP systems (Odoo v14 to v18), automations and mission-critical integrations used daily by companies in Brazil and Angola. Through NEXUS SOLUTIONS, I lead projects from discovery and database architecture to secure cloud deployment."}
            </p>
          </div>
        </section>

        <section id="solutions" className="pillars section-width">
          <h2>{lang === "pt" ? "Como posso ajudar seu negócio" : "How I help your business"}</h2>
          <p className="section-subtitle">
            {lang === "pt"
              ? "Foco em arquitetura sólida, entregas rápidas e zero retrabalho."
              : "Focused on solid architecture, fast delivery and zero rework."}
          </p>
          <div className="pillars-grid">
            <div className="pillar-card">
              <span className="pillar-tag">01 · WEB & SAAS</span>
              <h3>{lang === "pt" ? "Plataformas SaaS & PWA" : "SaaS Platforms & PWAs"}</h3>
              <p>
                {lang === "pt"
                  ? "Aplicações web multi-cliente com React, Next.js, Node.js e PostgreSQL. Autenticação segura, isolamento de dados (LGPD) e cobrança recorrente."
                  : "Multi-tenant web applications built with React, Next.js, Node.js and PostgreSQL. Secure auth, row-level isolation and recurring billing."}
              </p>
            </div>
            <div className="pillar-card">
              <span className="pillar-tag">02 · ERP & FISCAL</span>
              <h3>{lang === "pt" ? "Odoo ERP & Integrações" : "Odoo ERP & Integrations"}</h3>
              <p>
                {lang === "pt"
                  ? "Módulos customizados, migração de versões, localização fiscal/bancária (NF-e, NFS-e, CNAB) e tuning avançado de PostgreSQL."
                  : "Custom modules, version upgrades, fiscal/banking localization and deep PostgreSQL query optimization."}
              </p>
            </div>
            <div className="pillar-card">
              <span className="pillar-tag">03 · AUTOMATION & AI</span>
              <h3>{lang === "pt" ? "Automações, APIs & IA" : "Automation, APIs & AI"}</h3>
              <p>
                {lang === "pt"
                  ? "Fluxos inteligentes com n8n, agentes de IA, web scraping, webhooks de pagamento e conexão em tempo real entre sistemas."
                  : "Intelligent workflows with n8n, AI agents, web scraping, payment webhooks and real-time API synchronization."}
              </p>
            </div>
          </div>
        </section>

        <section className="experience section-width">
          <h2>{lang === "pt" ? "Experiência Profissional" : "Work Experience"}</h2>
          <div className="experience-grid">
            {experiences.map((item, index) => (
              <ExperienceCard key={item.title.en} item={item} index={index} lang={lang} />
            ))}
          </div>
        </section>

        <section className="skills section-width" aria-labelledby="skills-title">
          <h2 id="skills-title">
            {lang === "pt" ? (
              <>
                Stack moderna para <span>escalar</span> produtos
              </>
            ) : (
              <>
                Modern stack built to <span>scale</span> products
              </>
            )}
          </h2>
          <p>
            {lang === "pt"
              ? "Do front-end responsivo à infraestrutura em nuvem e bancos relacionais."
              : "From responsive interfaces to cloud infrastructure and relational databases."}
          </p>
          <div className="technology-list">
            {technologies.map(([icon, name]) => (
              <div className="technology" key={name} title={name}>
                <img src={`${A}/${icon}`} alt={name} />
              </div>
            ))}
          </div>
          <div className="skill-universe" aria-hidden="true">
            <img className="beam beam-1" src={`${A}/f9278.svg`} alt="" />
            <img className="beam beam-2" src={`${A}/f1284.svg`} alt="" />
            <img className="beam beam-3" src={`${A}/7494f.svg`} alt="" />
            <img className="beam beam-4" src={`${A}/b65dc.svg`} alt="" />
            <img className="beam beam-5" src={`${A}/7701c.svg`} alt="" />
            <img className="beam beam-6" src={`${A}/9320f.svg`} alt="" />
            <img className="planet-haze" src={`${A}/a76d1.svg`} alt="" />
            <img className="orbit orbit-1" src={`${A}/d6339.svg`} alt="" />
            <img className="orbit orbit-2" src={`${A}/6cced.svg`} alt="" />
            <img className="orbit orbit-3" src={`${A}/f35ed.svg`} alt="" />
            <img className="orbit orbit-4" src={`${A}/ebf17.svg`} alt="" />
            <img className="planet" src={`${A}/ffb89.svg`} alt="" />
            <img className="planet-logo" src={`${A}/k-symbol.svg`} alt="NEXUS SOLUTIONS" />
            {satellites.map(([icon, className]) => (
              <img key={icon} className={className} src={`${A}/${icon}`} alt="" />
            ))}
          </div>
        </section>

        <section id="projects" className="projects section-width" aria-label="Featured projects">
          <div className="projects-header">
            <h2>{lang === "pt" ? "Projetos em Destaque" : "Featured Projects"}</h2>
            <p>
              {lang === "pt"
                ? "Sistemas reais entregues com foco em performance, conformidade e escala."
                : "Real-world systems delivered with a focus on performance, compliance and scale."}
            </p>
          </div>

          <Project
            image="project-arseg.svg"
            imageClass="project-page-image"
            kicker={lang === "pt" ? "Engenharia Regulatória & ERP" : "Regulatory & ERP Engine"}
            title="ARSEG Reporting Engine"
            description={
              lang === "pt"
                ? "Motor desenvolvido em Odoo que gera mapas regulatórios automatizados a partir dos lançamentos contábeis, incluindo margem de solvência, resultado técnico por ramo e mapas de ativo imobilizado em arquitetura em camadas."
                : "An Odoo engine that generates regulatory workbooks from accounting entries, including solvency margin and technical result by branch, plus fixed asset sheets refactored into a layered architecture."
            }
            tags={["Python", "Odoo", "PostgreSQL", "XlsxWriter", "Clean Architecture"]}
            ctaLabel={lang === "pt" ? "Solicitar projeto similar" : "Discuss similar project"}
          />

          <Project
            image="project-fiscal.svg"
            reverse
            kicker={lang === "pt" ? "Compliance Fiscal & Integrações" : "Fiscal Compliance & APIs"}
            title={lang === "pt" ? "Reforma Tributária CBS/IBS & NFS-e" : "CBS/IBS Tax Reform & Service Invoices"}
            description={
              lang === "pt"
                ? "Implementação e rastreamento fiscal no Odoo 18 Enterprise para garantir o envio correto dos novos tributos CBS/IBS via AvaTax e eliminação de rejeições de XML na emissão de NFS-e municipal."
                : "Enabled fiscal reform modules in Odoo 18 Enterprise so AvaTax payloads carry the new CBS/IBS taxes, eliminating municipal XML rejections on service invoices."
            }
            tags={["Odoo 18", "Python", "REST/XML", "AvaTax", "l10n-brazil"]}
            ctaLabel={lang === "pt" ? "Solicitar projeto similar" : "Discuss similar project"}
          />
        </section>
      </main>

      <footer id="contact" className="contact section-width">
        <h2>{lang === "pt" ? "Vamos tirar seu projeto do papel" : "Let's build your next system"}</h2>
        <p>
          {lang === "pt"
            ? "Disponível para projetos fechados, consultoria técnica B2B e contratos remotos de longo prazo. Envie o contexto da sua demanda e respondo rapidamente com um plano técnico e estimativa."
            : "Available for fixed-scope projects, B2B technical consulting and long-term remote contracts. Send your context and I will reply promptly with a plan and estimate."}
        </p>
        <div className="contact-links">
          <a className="email-btn" href="mailto:kaynnanx1@gmail.com">
            kaynnanx1@gmail.com
          </a>
        </div>
        <div className="social-row">
          <a href="https://github.com/kaynnan" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a href="https://www.linkedin.com/in/kaynnanbardauil" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
          <a
            href="https://www.workana.com/freelancer/a1292a22656bc7a7d133d85385ff4b7b"
            target="_blank"
            rel="noreferrer"
          >
            Workana
          </a>
        </div>
        <div className="legal-footer">
          NEXUS SOLUTIONS LICENCIAMENTO DE SOFTWARES LTDA · CNPJ 64.001.620/0001-28 · Kaynnan Bardauil Lemes (Founder)
        </div>
      </footer>
    </div>
  );
}
