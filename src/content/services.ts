/**
 * Serviços da Eletrel.
 *
 * Os serviços NÃO se editam aqui: cada serviço é uma pasta em
 * src/content/servicos/<endereco>/ com:
 *   servico.md  → textos (título, resumo, características, benefícios…)
 *   marcas/     → logótipos das marcas associadas
 *   fotos/      → fotografias da Eletrel a fazer o serviço
 * Ver src/content/servicos/LEIA-ME.md. Este ficheiro só lê essas pastas.
 */
import type { ImageMetadata } from 'astro';

export type IconName =
  | 'motor' | 'brake' | 'pump' | 'generator' | 'washer' | 'drill' | 'maintenance' | 'advice' | 'tools' | 'bolt' | 'coil' | 'factory';

export type CategorySlug = 'bobinagem' | 'equipamentos' | 'industria';

export const categories: { slug: CategorySlug; code: string; title: string; intro: string }[] = [
  {
    slug: 'bobinagem',
    code: '01',
    title: 'Bobinagem',
    intro: 'A especialidade da casa: rebobinagem de motores elétricos e de travões elétricos industriais.',
  },
  {
    slug: 'equipamentos',
    code: '02',
    title: 'Reparação e venda de equipamentos',
    intro: 'Reparamos e vendemos os equipamentos elétricos que fazem mexer obras, oficinas e fábricas.',
  },
  {
    slug: 'industria',
    code: '03',
    title: 'Indústria e aconselhamento',
    intro: 'Manutenção industrial e apoio na escolha das máquinas e ferramentas certas para cada trabalho.',
  },
];

/** Processo de trabalho genérico — A CONFIRMAR pela empresa. */
export const processSteps = [
  { title: 'Contacto', text: 'Fale connosco por telefone, email ou presencialmente e descreva o problema ou a necessidade.' },
  { title: 'Diagnóstico', text: 'O equipamento é analisado na oficina para identificar a avaria e a sua causa.' },
  { title: 'Orçamento', text: 'Apresentamos o orçamento antes de avançar com a intervenção.' },
  { title: 'Execução', text: 'Reparação, rebobinagem ou substituição de componentes na nossa oficina.' },
  { title: 'Teste e entrega', text: 'O equipamento é testado antes de ser devolvido ao cliente.' },
];

export interface BrandLogo { name: string; image: ImageMetadata; svg: boolean }
export interface ServicePhoto { alt: string; image: ImageMetadata }

export interface Service {
  slug: string;
  category: CategorySlug;
  /** Código gerado automaticamente: n.º da categoria + ordem (ex.: 01.2). */
  code: string;
  order: number;
  title: string;
  shortTitle: string;
  icon: IconName;
  summary: string;
  examples?: string[];
  features: string[];
  benefits: string[];
  seoTitle: string;
  seoDescription: string;
  draft: boolean;
  /** Texto da descrição (corpo do servico.md). */
  Content: any;
  brands: BrandLogo[];
  photos: ServicePhoto[];
}

const ICONS: IconName[] = ['motor', 'brake', 'pump', 'generator', 'washer', 'drill', 'maintenance', 'advice', 'tools', 'bolt', 'coil', 'factory'];

const mdFiles = import.meta.glob<{ frontmatter: Record<string, any>; Content: any }>('./servicos/*/servico.md', { eager: true });
const brandFiles = import.meta.glob<{ default: any }>('./servicos/*/marcas/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP,avif,svg,SVG}', { eager: true });
const photoFiles = import.meta.glob<{ default: ImageMetadata }>('./servicos/*/fotos/*.{png,PNG,jpg,JPG,jpeg,JPEG,webp,WEBP,avif}', { eager: true });

const folderOf = (path: string) => path.split('/')[2];
const fileOf = (path: string) => path.split('/').pop()!;
/** "01-rebobinagem_motor.jpg" → "Rebobinagem motor" */
const humanize = (file: string) => {
  const t = file.replace(/\.[^.]+$/, '').replace(/^\d+[\s._-]*/, '').replace(/[-_]+/g, ' ').trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
};
const titleCase = (t: string) => t.replace(/(^|[\s-])(\p{L})/gu, (_, sep, c) => sep + c.toUpperCase());
const byFile = (a: string, b: string) => fileOf(a).localeCompare(fileOf(b), 'pt', { numeric: true });
/** Metadados de imagem (para SVG importado como componente, os dados vêm nas propriedades). */
const meta = (m: any): ImageMetadata => (m && typeof m === 'object' && 'src' in m ? m : { src: m.src, width: m.width, height: m.height, format: m.format ?? 'svg' }) as ImageMetadata;

function fail(slug: string, msg: string): never {
  throw new Error(`[serviços] src/content/servicos/${slug}/servico.md: ${msg}`);
}

const loaded = Object.entries(mdFiles)
  .filter(([path]) => !folderOf(path).startsWith('_'))
  .map(([path, mod]) => {
    const slug = folderOf(path);
    const f = mod.frontmatter ?? {};
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) fail(slug, 'o nome da pasta só pode ter minúsculas, números e hífenes (sem acentos nem espaços).');
    for (const k of ['titulo', 'resumo', 'categoria']) if (!f[k]) fail(slug, `falta o campo "${k}".`);
    if (!categories.some((c) => c.slug === f.categoria)) fail(slug, `categoria "${f.categoria}" inválida. Use: ${categories.map((c) => c.slug).join(', ')}.`);
    const icon: IconName = ICONS.includes(f.icone) ? f.icone : 'tools';

    const brands = Object.entries(brandFiles)
      .filter(([p]) => folderOf(p) === slug)
      .sort(([a], [b]) => byFile(a, b))
      .map(([p, m]) => ({ name: titleCase(humanize(fileOf(p))), image: meta(m.default), svg: /\.svg$/i.test(p) }));
    const photos = Object.entries(photoFiles)
      .filter(([p]) => folderOf(p) === slug)
      .sort(([a], [b]) => byFile(a, b))
      .map(([p, m]) => {
        const name = humanize(fileOf(p));
        // nomes automáticos de câmaras (IMG_1234, DSC0001…) não servem de descrição
        const generic = /^(img|dsc|dscn|pxl|photo|foto|image|imagem|whatsapp|screenshot)\b|^\d+$/i.test(name.replace(/\s/g, ''));
        return { alt: generic ? `${f.titulo} — trabalho na oficina da Eletrel` : name, image: m.default };
      });

    return {
      slug,
      category: f.categoria as CategorySlug,
      order: Number(f.ordem ?? 99),
      code: '',
      title: String(f.titulo),
      shortTitle: String(f.tituloCurto ?? f.titulo),
      icon,
      summary: String(f.resumo),
      examples: f.exemplos?.length ? f.exemplos : undefined,
      features: f.caracteristicas ?? [],
      benefits: f.beneficios ?? [],
      seoTitle: String(f.seoTitulo ?? f.titulo),
      seoDescription: String(f.seoDescricao ?? f.resumo),
      draft: Boolean(f.provisorio),
      Content: mod.Content,
      brands,
      photos,
    } satisfies Service;
  });

/** Todos os serviços, ordenados por categoria e depois pelo campo "ordem". */
export const services: Service[] = categories.flatMap((c) =>
  loaded
    .filter((s) => s.category === c.slug)
    .sort((a, b) => a.order - b.order || a.title.localeCompare(b.title, 'pt'))
    .map((s, i) => ({ ...s, code: `${c.code}.${i + 1}` })),
);

export const servicesByCategory = categories.map((c) => ({
  ...c,
  services: services.filter((s) => s.category === c.slug),
}));
