import type { StaticImageData } from 'next/image';
import type { IconType } from 'react-icons';
import {
  SiCss,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiNextdotjs,
  SiNodedotjs,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
} from 'react-icons/si';
import { TbBrandReactNative } from 'react-icons/tb';
import AprendizImg from '@public/AprendizDigital.png';
import BairesDevLogo from '@public/BairesDev.png';
import DojoFindLogo from '@public/DojoFind.png';
import EBMGroupLogo from '@public/EBM_Group.png';
import FormulaImg from '@public/FormulaSAE.png';
import LdemImg from '@public/LDEM.jpg';
import LetrusImg from '@public/letrus.png';
import MeuColegioImg from '@public/MeuColegio.png';
import NubankImg from '@public/Nubank.jpg';
import ObjectEdgeLogo from '@public/object-edge-squarelogo.png';
import DojoFindAppCover from '@public/projects/app.webp';
import BackofficeCover from '@public/projects/backoffice.webp';
import DojoFindCover from '@public/projects/dojofind.webp';
import MiosotisCover from '@public/projects/miosotis.webp';
import PortfolioCover from '@public/projects/portfolio.webp';
import ZombieCover from '@public/projects/zombie.webp';
import SiemensImg from '@public/Siemens.jpg';

/**
 * Locale-independent profile data. All visible text lives in
 * src/i18n/dictionaries; entries here are matched to it by array index.
 */

export const profile = {
  firstName: 'Felipe',
  lastName: 'Monteiro',
  fullName: 'Felipe de Alcântara Monteiro',
  /** Main address of the site (no trailing slash). */
  siteUrl: 'https://www.felipedeamonteiro.com',
  github: 'https://github.com/felipedeamonteiro',
  linkedin: 'https://www.linkedin.com/in/felipeamonteiro/',
  /** First professional software-development role (Letrus). */
  devCareerStart: new Date(2019, 0, 1),
} as const;

export type ExperienceKind = 'work' | 'academic';

export interface ExperienceData {
  company: string;
  kind: ExperienceKind;
  logo: StaticImageData;
  /**
   * The logo has content up to its corners, so it is shrunk to fit inside the
   * circular frame instead of being clipped by it.
   */
  logoInset?: boolean;
  /** Background of the circular frame (defaults to white). */
  logoBg?: string;
  /** Websites of the company or of the clients served, shown under the text. */
  links?: { label: string; href: string }[];
}

/** Same order as dictionary.experience.items. */
export const experiences: ExperienceData[] = [
  { company: 'Fórmula SAE Unicamp', kind: 'academic', logo: FormulaImg },
  { company: 'LDEM Unicamp', kind: 'academic', logo: LdemImg },
  { company: 'Meu Colégio', kind: 'work', logo: MeuColegioImg },
  { company: 'Siemens Industry Software', kind: 'work', logo: SiemensImg },
  { company: 'Siemens Industry Software', kind: 'work', logo: SiemensImg },
  { company: 'Nubank', kind: 'work', logo: NubankImg },
  { company: 'Aprendiz Digital', kind: 'work', logo: AprendizImg },
  {
    company: 'Letrus',
    kind: 'work',
    logo: LetrusImg,
    links: [{ label: 'Letrus', href: 'https://www.letrus.com/' }],
  },
  {
    company: 'Object Edge',
    kind: 'work',
    logo: ObjectEdgeLogo,
    links: [
      { label: 'BeachBody', href: 'https://www.bodi.com/' },
      { label: 'Nuts', href: 'https://nuts.com/' },
      { label: 'Peça aí', href: 'https://peca.ai/' },
      { label: 'Founders Network', href: 'https://foundersnetwork.com/' },
    ],
  },
  {
    company: 'EBM Group',
    kind: 'work',
    logo: EBMGroupLogo,
    logoInset: true,
    logoBg: '#010101',
    links: [
      {
        label: 'SDAMed',
        href: 'https://play.google.com/store/apps/details?id=sdamed.app',
      },
    ],
  },
  {
    company: 'BairesDev',
    kind: 'work',
    logo: BairesDevLogo,
    logoInset: true,
    links: [
      { label: 'eBay', href: 'https://www.ebay.com/' },
      {
        label: 'Momeaze',
        href: 'https://play.google.com/store/apps/details?id=com.momeaze.momeazeapp&hl=pt_BR',
      },
      { label: 'Zero Hash', href: 'https://zerohash.com/br' },
    ],
  },
  {
    company: 'DojoFind',
    kind: 'work',
    logo: DojoFindLogo,
    logoInset: true,
    links: [{ label: 'DojoFind', href: 'https://www.dojofind.com.br/' }],
  },
];

/** Index of the role that is still ongoing (shown with a "current" badge). */
export const currentExperienceIndex = experiences.length - 1;

export interface ProjectData {
  image: StaticImageData;
  /** Live site. */
  href?: string;
  /** Public source code. With neither link the card shows a "private" badge. */
  repo?: string;
  tags: string[];
}

/** Same order as dictionary.projects.items. */
export const projects: ProjectData[] = [
  {
    image: DojoFindCover,
    href: 'https://www.dojofind.com.br',
    tags: ['Next.js', 'Fastify', 'PostgreSQL'],
  },
  {
    image: DojoFindAppCover,
    tags: ['React Native', 'Expo', 'TypeScript'],
  },
  {
    image: BackofficeCover,
    tags: ['Next.js', 'TanStack Query', 'Recharts'],
  },
  {
    // No public link on purpose: its backoffice has no login yet.
    image: MiosotisCover,
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
  },
  {
    image: ZombieCover,
    repo: 'https://github.com/felipedeamonteiro/The_Resident_Zombie_Fullstack',
    tags: ['Python', 'Django', 'Next.js'],
  },
  {
    image: PortfolioCover,
    repo: 'https://github.com/felipedeamonteiro/felipe_websitex',
    tags: ['Next.js', 'Three.js', 'i18n'],
  },
];

export interface EarlierProjectData {
  demo?: string;
  repo: string;
  tags: string[];
}

/** Hiring challenges. Same order as dictionary.projects.earlier.items. */
export const earlierProjects: EarlierProjectData[] = [
  {
    demo: 'https://venturus-frontend-test-2020.vercel.app/',
    repo: 'https://github.com/felipedeamonteiro/venturus_frontend_test_2020',
    tags: ['React', 'TypeScript', 'REST API'],
  },
  {
    // No demo: the API domain is offline, so the panel does not work.
    repo: 'https://github.com/felipedeamonteiro/credere_backend_test',
    tags: ['Node.js', 'PostgreSQL', 'CI/CD'],
  },
  {
    repo: 'https://github.com/felipedeamonteiro/conta_simples_Backend',
    tags: ['Node.js', 'TypeORM', 'JWT'],
  },
  {
    demo: 'https://caos-focado-frontend-test.vercel.app/',
    repo: 'https://github.com/felipedeamonteiro/caos_focado_frontend_test',
    tags: ['React', 'TypeScript', 'Yup'],
  },
];

export interface SkillData {
  name: string;
  level: number;
}

/** Self-assessed levels, same as the original About section. */
export const skills: SkillData[] = [
  { name: 'React.js', level: 95 },
  { name: 'CSS', level: 95 },
  { name: 'HTML', level: 95 },
  { name: 'Node.js', level: 90 },
  { name: 'Next.js', level: 90 },
  { name: 'React-Native', level: 90 },
  { name: 'AI', level: 90 },
  { name: 'Typescript', level: 95 },
  { name: 'Python', level: 75 },
];

export interface ToolData {
  name: string;
  icon: IconType;
  color: string;
  /** Brand colour (any CSS colour, may be a var). */
  /** Image used for the 3D tech balls on /cyber. */
  ball?: string;
}

export const tools: ToolData[] = [
  { name: 'HTML5', icon: SiHtml5, color: '#e34f26', ball: '/tech/html.png' },
  { name: 'CSS', icon: SiCss, color: '#2965f1', ball: '/tech/css.png' },
  {
    name: 'JavaScript',
    icon: SiJavascript,
    color: '#f7df1e',
    ball: '/tech/javascript.png',
  },
  {
    name: 'TypeScript',
    icon: SiTypescript,
    color: '#3178c6',
    ball: '/tech/typescript.png',
  },
  { name: 'React', icon: SiReact, color: '#61dafb', ball: '/tech/reactjs.png' },
  { name: 'Next.js', icon: SiNextdotjs, color: 'var(--g-text)' },
  { name: 'React Native', icon: TbBrandReactNative, color: '#61dafb' },
  {
    name: 'Node.js',
    icon: SiNodedotjs,
    color: '#5fa04e',
    ball: '/tech/nodejs.png',
  },
  { name: 'Python', icon: SiPython, color: '#ffd43b' },
  {
    name: 'Tailwind CSS',
    icon: SiTailwindcss,
    color: '#38bdf8',
    ball: '/tech/tailwind.png',
  },
  { name: 'Git', icon: SiGit, color: '#f05032', ball: '/tech/git.png' },
];

const MS_PER_YEAR = 365.25 * 24 * 60 * 60 * 1000;

/** Stats shown in the hero bar, all derived from the data above. */
export function getStats(now: Date = new Date()) {
  const devYears = Math.max(
    1,
    Math.floor(
      (now.getTime() - profile.devCareerStart.getTime()) / MS_PER_YEAR,
    ),
  );
  const companies = new Set(
    experiences
      .filter((item) => item.kind === 'work')
      .map((item) => item.company),
  ).size;

  return {
    devYears,
    companies,
    projects: '15+',
    technologies: '11+',
  };
}
