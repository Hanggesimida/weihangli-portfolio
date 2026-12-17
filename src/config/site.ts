export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://weihangli.dev";

export const CONTACT_EMAIL = "hanggesimida@gmail.com";

export const SOCIAL_LINKS = [
  { id: "github", href: "https://github.com/hanggesimida" },
  { id: "telegram", href: "https://t.me/WeihangLi" },
  { id: "instagram", href: "https://www.instagram.com/lwphgr/" },
  { id: "whatsapp", href: "https://wa.me/8613728215486" },
] as const;

export type SocialId = (typeof SOCIAL_LINKS)[number]["id"];

export const RESUME_FILES = {
  zh: "/resume/weihang-li-resume-zh.pdf",
  en: "/resume/weihang-li-resume-en.pdf",
} as const;

export const getResumeHref = (locale: string) =>
  locale.startsWith("zh") ? RESUME_FILES.zh : RESUME_FILES.en;

export const PROJECTS = [
  {
    id: "energyCopilot",
    bgImage: "/images/projects/works_bg_06.webp",
    previewImage: "/images/projects/works_copilot.webp",
    siteUrl: "https://hynel-energy.com/estimate",
  },
  {
    id: "hynelWeb",
    bgImage: "/images/projects/works_bg_05.webp",
    previewImage: "/images/projects/works_hynel_web.webp",
    siteUrl: "https://hynel-energy.com",
  },
  {
    id: "keyboardDesigner",
    bgImage: "/images/projects/works_bg_04.webp",
    previewImage: "/images/projects/works_kbd.png",
    siteUrl: "https://kbd.weihangli.dev",
    githubUrl: "https://github.com/Hanggesimida/keyboard-designer",
  },
  {
    id: "portfolio",
    bgImage: "/images/projects/works_bg_01.webp",
    previewImage: "/images/projects/works_portfolio.jpg",
    githubUrl: "https://github.com/Hanggesimida/weihangli-portfolio",
  },
  {
    id: "hynel",
    bgImage: "/images/projects/works_bg_02.webp",
    previewImage: "/images/projects/works_hynel.png",
  },
  {
    id: "vehicleSearch",
    bgImage: "/images/projects/works_bg_03.webp",
    previewImage: "/images/projects/works_vehicle_search.jpg",
  },
] as const;

export const SKILL_GROUPS = [
  {
    id: "languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "Dart", "SQL"],
  },
  {
    id: "frameworks",
    items: [
      "Vue",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "Electron",
      "React Native",
      "Spring Boot",
      "FastAPI",
      "Vercel AI SDK",
      "Three.js",
      "ECharts",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
    ],
  },
  {
    id: "tools",
    items: [
      "Git",
      "Apifox",
      "Docker",
      "Vercel",
      "Alibaba Cloud",
      "Tencent Cloud",
      "Prisma",
      "PostgreSQL",
      "MySQL",
      "SQLite",
      "Redis",
    ],
  },
] as const;
