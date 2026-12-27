import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import {
  SiFlutter,
  SiPostgresql,
  SiPrisma,
  SiSupabase,
  SiSwift,
  SiTypescript,
  SiVercel,
} from "react-icons/si";

export type SkillItem = {
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  url: string;
};

// アプリの技術が先。en・mn の「私について」に出る (ja は「アプリの作り方」の段)
export const skillItems: SkillItem[] = [
  {
    name: "Swift",
    icon: SiSwift,
    url: "https://www.swift.org/",
  },
  {
    name: "Flutter",
    icon: SiFlutter,
    url: "https://flutter.dev/",
  },
  {
    name: "Supabase",
    icon: SiSupabase,
    url: "https://supabase.com/",
  },
  {
    name: "Next.js",
    icon: RiNextjsFill,
    url: "https://nextjs.org/",
  },
  {
    name: "TypeScript",
    icon: SiTypescript,
    url: "https://www.typescriptlang.org/",
  },
  {
    name: "Tailwind CSS",
    icon: RiTailwindCssFill,
    url: "https://tailwindcss.com/",
  },
  {
    name: "PostgreSQL",
    icon: SiPostgresql,
    url: "https://www.postgresql.org/",
  },
  {
    name: "Prisma",
    icon: SiPrisma,
    url: "https://www.prisma.io/",
  },
  {
    name: "Vercel",
    icon: SiVercel,
    url: "https://vercel.com/",
  },
];
