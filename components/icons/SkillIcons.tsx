import {
  SiPhp,
  SiLaravel,
  SiMysql,
  SiHtml5,
  SiJavascript,
  SiVuedotjs,
  SiNuxt,
  SiInertia,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiFirebase,
  SiGit,
  SiUbuntu,
  SiTailwindcss,
  SiAntdesign,
} from "@icons-pack/react-simple-icons";
import { ArrowsRightLeftIcon } from "@heroicons/react/24/outline";
import { ComponentType } from "react";

type SimpleIconComponent = ComponentType<{ color?: string; size?: number; className?: string }>;
type HeroIconComponent = ComponentType<{ className?: string }>;

export type SkillIconComponent = SimpleIconComponent | HeroIconComponent;

// Official brand colors from Simple Icons
export const skillBrandColorMap: Record<string, string> = {
  PHP: "#777BB4",
  Laravel: "#FF2D20",
  MySQL: "#4479A1",
  HTML: "#E34F26",
  JavaScript: "#F7DF1E",
  "Vue.js": "#4FC08D",
  "Nuxt.js": "#00DC82",
  "Inertia.js": "#9553E9",
  "React.js": "#61DAFB",
  "Next.js": "#000000",
  "Node.js": "#5FA04E",
  Firebase: "#DD2C00",
  Git: "#F05032",
  Ubuntu: "#E95420",
  TailwindCSS: "#06B6D4",
  "Ant Design": "#0170FE",
  "REST API": "#6366f1",
};

// Card background colors that complement each brand color
export const skillColorMap: Record<string, string> = {
  PHP: "from-violet-500/10 to-blue-500/10",
  Laravel: "from-red-500/10 to-orange-500/10",
  MySQL: "from-blue-500/10 to-cyan-500/10",
  HTML: "from-orange-500/10 to-red-500/10",
  JavaScript: "from-yellow-400/10 to-amber-400/10",
  "Vue.js": "from-emerald-500/10 to-green-500/10",
  "Nuxt.js": "from-green-400/10 to-teal-500/10",
  "Inertia.js": "from-purple-500/10 to-violet-500/10",
  "React.js": "from-cyan-400/10 to-blue-500/10",
  "Next.js": "from-slate-500/10 to-slate-700/10",
  "Node.js": "from-lime-500/10 to-green-600/10",
  Firebase: "from-orange-500/10 to-amber-500/10",
  Git: "from-rose-500/10 to-red-600/10",
  Ubuntu: "from-orange-500/10 to-amber-600/10",
  TailwindCSS: "from-teal-400/10 to-cyan-500/10",
  "Ant Design": "from-blue-500/10 to-indigo-500/10",
  "REST API": "from-indigo-500/10 to-purple-500/10",
};

export const skillIconMap: Record<string, SkillIconComponent> = {
  PHP: SiPhp as SimpleIconComponent,
  Laravel: SiLaravel as SimpleIconComponent,
  MySQL: SiMysql as SimpleIconComponent,
  HTML: SiHtml5 as SimpleIconComponent,
  JavaScript: SiJavascript as SimpleIconComponent,
  "Vue.js": SiVuedotjs as SimpleIconComponent,
  "Nuxt.js": SiNuxt as SimpleIconComponent,
  "Inertia.js": SiInertia as SimpleIconComponent,
  "React.js": SiReact as SimpleIconComponent,
  "Next.js": SiNextdotjs as SimpleIconComponent,
  "Node.js": SiNodedotjs as SimpleIconComponent,
  Firebase: SiFirebase as SimpleIconComponent,
  Git: SiGit as SimpleIconComponent,
  Ubuntu: SiUbuntu as SimpleIconComponent,
  TailwindCSS: SiTailwindcss as SimpleIconComponent,
  "Ant Design": SiAntdesign as SimpleIconComponent,
  "REST API": ArrowsRightLeftIcon as HeroIconComponent,
};

export function getSkillIcon(skill: string): SkillIconComponent {
  return skillIconMap[skill] ?? (SiPhp as SimpleIconComponent);
}

export function getSkillColor(skill: string): string {
  return skillColorMap[skill] ?? "from-indigo-500/10 to-purple-500/10";
}

export function getSkillBrandColor(skill: string): string {
  return skillBrandColorMap[skill] ?? "#6366f1";
}

export function isRestApiSkill(skill: string): boolean {
  return skill === "REST API";
}
