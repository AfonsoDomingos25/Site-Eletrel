/**
 * Fundadores e equipa.
 * Nomes fornecidos. Fotografias, cargos, biografias e percurso: A PREENCHER.
 * Para adicionar uma fotografia: colocar o ficheiro em src/assets/team/ e
 * importar aqui, ex.: import alexandra from '../assets/team/alexandra.jpg';
 */
import type { ImageMetadata } from 'astro';

export interface Person {
  name: string;
  initials: string;
  role: string;
  /** Cargo específico — A PREENCHER (ex.: Gerente, Direção técnica). */
  position: string | null;
  photo: ImageMetadata | null;
  bio: string | null;
  career: string | null;
  expertise: string[];
}

export const founders: Person[] = [
  {
    name: 'Alexandra Domingos',
    initials: 'AD',
    role: 'Fundadora',
    position: null,
    photo: null,
    bio: null,
    career: null,
    expertise: [],
  },
  {
    name: 'Horácio Domingos',
    initials: 'HD',
    role: 'Fundador',
    position: null,
    photo: null,
    bio: null,
    career: null,
    expertise: [],
  },
];

/** Restante equipa (opcional). Vazio = secção escondida. */
export const team: Person[] = [];

export const sharedMission =
  'Fornecer à indústria da zona os melhores equipamentos elétricos e serviços de manutenção industrial.';
