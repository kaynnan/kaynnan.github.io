export const navItems = [
  { name: "About", link: "#about" },
  { name: "Projects", link: "#projects" },
  { name: "Posts", link: "#posts" },
  { name: "Contact", link: "#contact" },
];

export const gridItems = [
  {
    id: 1,
    title: "I build systems that run in production, not slides that only look good.",
    description: "",
    className: "lg:col-span-3 md:col-span-6 md:row-span-4 lg:min-h-[60vh]",
    imgClassName: "w-full h-full",
    titleClassName: "justify-end",
    img: "/profile.jpeg",
    spareImg: "",
  },
  {
    id: 2,
    title: "Eight years building software, five with Python and Odoo v14 to v18.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "",
    spareImg: "",
  },
  {
    id: 3,
    title: "My tech stack",
    description: "Odoo, Python, React, Node, PostgreSQL and Docker.",
    className: "lg:col-span-2 md:col-span-3 md:row-span-2",
    imgClassName: "",
    titleClassName: "justify-center",
    img: "",
    spareImg: "",
  },
  {
    id: 4,
    title: "Odoo specialist and OCA contributor.",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-start",
    img: "/grid.svg",
    spareImg: "/b4.svg",
  },
  {
    id: 5,
    title: "Currently evolving IntegraMais, a management platform for Guarda Mirim.",
    description: "Laravel, React, Docker, CI/CD and AWS.",
    className: "md:col-span-3 md:row-span-2",
    imgClassName: "absolute right-0 bottom-0 md:w-96 w-60",
    titleClassName: "justify-center md:justify-start lg:justify-center",
    img: "/b5.svg",
    spareImg: "/grid.svg",
  },
  {
    id: 6,
    title: "Do you want to start a project together?",
    description: "",
    className: "lg:col-span-2 md:col-span-3 md:row-span-1",
    imgClassName: "",
    titleClassName: "justify-center md:max-w-full max-w-60 text-center",
    img: "",
    spareImg: "",
  },
];

export const projects = [
  {
    id: 1,
    title: "ARSEG reporting engine",
    des: "Odoo engine that generates regulatory workbooks from accounting entries, including solvency margin, technical result by branch and fixed asset sheets. Refactored into a layered architecture.",
    img: "/project-arseg.svg",
    iconLists: ["/tech-odoo.svg", "/tech-python.svg", "/tech-postgresql.svg"],
    link: "mailto:kaynnanx1@gmail.com?subject=ARSEG%20reporting%20engine",
  },
  {
    id: 2,
    title: "CBS/IBS on service invoices",
    des: "Enabled the missing fiscal reform module so the AvaTax payload carries the new CBS/IBS taxes, and traced an NFS-e rejection to an empty municipal tax field in the XML.",
    img: "/project-fiscal.svg",
    iconLists: ["/tech-odoo.svg", "/tech-python.svg", "/tech-nextjs.svg"],
    link: "mailto:kaynnanx1@gmail.com?subject=CBS%2FIBS%20on%20service%20invoices",
  },
  {
    id: 3,
    title: "IntegraMais — Guarda Mirim",
    des: "Management platform for apprentice recruitment, payroll, social quota, partner company evaluations and notifications, delivered in 12 RFC-driven phases with CI/CD and automated migrations.",
    img: "/b1.svg",
    iconLists: ["/re.svg", "/tail.svg", "/dockerName.svg", "/next.svg"],
    link: "mailto:kaynnanx1@gmail.com?subject=IntegraMais",
  },
  {
    id: 4,
    title: "Odoo v14 to v18 migrations",
    des: "Version migrations with OCA standards, PostgreSQL tuning and integrations that survive a version bump, for clients in Brazil and Angola.",
    img: "/b4.svg",
    iconLists: ["/tech-odoo.svg", "/tech-postgresql.svg", "/tech-docker.svg"],
    link: "mailto:kaynnanx1@gmail.com?subject=Odoo%20migrations",
  },
];

export const companies = [
  { id: 1, img: "/tech-odoo.svg" },
  { id: 2, img: "/tech-python.svg" },
  { id: 3, img: "/tech-postgresql.svg" },
  { id: 4, img: "/tech-docker.svg" },
  { id: 5, img: "/tech-aws.svg" },
  { id: 6, img: "/tech-nextjs.svg" },
  { id: 7, img: "/re.svg" },
];

export const workExperience = [
  {
    id: 1,
    title: "Odoo Developer – TIS",
    desc: "Dec 2025 - Present. Regulatory reporting, insurance integrations and release automation for the Angolan market. Odoo for Brazil and Angola: ARSEG workbooks, SOAP connectors and versioned releases with remote teams.",
    className: "md:col-span-2",
    thumbnail: "/tech-odoo.svg",
  },
  {
    id: 2,
    title: "Founder – Ark Solutions",
    desc: "Discovery to delivery. Turned vague briefs into scoped work with clear deliverables, timelines and a stack that fits the problem.",
    className: "md:col-span-2",
    thumbnail: "/b4.svg",
  },
  {
    id: 3,
    title: "Odoo Developer – Escodoo",
    desc: "Mar 2023 - Oct 2026. Custom modules for sales, inventory, accounting and MRP, real-time integrations and version migrations. Odoo v14 to v18, OCA standards and PostgreSQL tuning.",
    className: "md:col-span-2",
    thumbnail: "/tech-odoo.svg",
  },
  {
    id: 4,
    title: "Robotics Teacher – Colégio Objetivo",
    desc: "Jan 2022 - Nov 2024. Taught robotics and programming to school students, turning hardware and code into something they could see working on the bench.",
    className: "md:col-span-2",
    thumbnail: "/b5.svg",
  },
];

export const socialMedia = [
  { id: 1, img: "/git.svg", link: "https://github.com/kaynnan" },
  { id: 2, img: "/link.svg", link: "https://www.linkedin.com/in/kaynnanbardauil" },
  { id: 3, img: "/wha.svg", link: "mailto:kaynnanx1@gmail.com" },
  { id: 4, img: "/app.svg", link: "https://www.workana.com/freelancer/a1292a22656bc7a7d133d85385ff4b7b" },
];
