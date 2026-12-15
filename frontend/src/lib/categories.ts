export const CATEGORIES = {
  tech: { label: "Tecnologia", iconClass: "laptop", color: "#e63946" },
  sports: { label: "Esportes", iconClass: "football", color: "#2a9d8f" },
  politics: { label: "Política", iconClass: "landmark", color: "#264653" },
  economy: { label: "Economia", iconClass: "chart", color: "#e9c46a", textDark: true },
  health: { label: "Saúde", iconClass: "hospital", color: "#e76f51" },
  security: { label: "Segurança", iconClass: "shield", color: "#9d0208" },
  science: { label: "Ciência", iconClass: "microscope", color: "#457b9d" },
  entertainment: { label: "Entretenimento", iconClass: "clapperboard", color: "#8338ec" },
  agriculture: { label: "Agronegócio", iconClass: "wheat", color: "#606c38" },
  education: { label: "Educação", iconClass: "graduation", color: "#0081a7" },
  culture: { label: "Cultura", iconClass: "palette", color: "#7209b7" },
  clima: { label: "Clima", iconClass: "cloud", color: "#0284c7" },
  general: { label: "Geral", iconClass: "newspaper", color: "#6c757d" },
} as const;

// Aliases: o banco usa o nome da role do repórter; o frontend usa chaves curtas
const CATEGORY_ALIASES: Record<string, CategorySlug> = {
  technology: "tech",
  security: "security",
  politics: "politics",
  economy: "economy",
  health: "health",
  agriculture: "agriculture",
  education: "education",
  culture: "culture",
  entertainment: "entertainment",
  sports: "sports",
  science: "science",
  clima: "clima",
  general: "general",
  government: "politics",
  governance: "politics",
};

export type CategorySlug = keyof typeof CATEGORIES;

export function getCategory(slug?: string) {
  if (!slug) return CATEGORIES.general;
  const key = CATEGORY_ALIASES[slug] ?? (CATEGORIES as Record<string, unknown>)[slug];
  if (typeof key === "string") return CATEGORIES[key as CategorySlug] ?? CATEGORIES.general;
  return (key as (typeof CATEGORIES)[CategorySlug]) ?? CATEGORIES.general;
}

export const CATEGORY_LIST = Object.entries(CATEGORIES).map(([slug, v]) => ({ slug, ...v }));

export function categorySlug(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const aliases: Record<string, string> = {
    technology: "tech",
    entertainment: "culture",
    ciencia: "science",
    governanca: "politics",
    "governança": "politics",
    government: "politics",
    governance: "politics",
  };
  const slug = Object.hasOwn(aliases, value) ? aliases[value] : value;
  return Object.hasOwn(CATEGORIES, slug) ? slug : null;
}

/** Imagem padrão do portal, usada quando a matéria não tem fotografia. */
export const DEFAULT_ARTICLE_IMAGE = "/images/portal-cerrado-padrao.webp";

export const PATTERN_IMAGES: Record<string, string> = {
  technology: DEFAULT_ARTICLE_IMAGE,
  tech: DEFAULT_ARTICLE_IMAGE,
  sports: DEFAULT_ARTICLE_IMAGE,
  politics: DEFAULT_ARTICLE_IMAGE,
  economy: DEFAULT_ARTICLE_IMAGE,
  health: DEFAULT_ARTICLE_IMAGE,
  security: DEFAULT_ARTICLE_IMAGE,
  science: DEFAULT_ARTICLE_IMAGE,
  entertainment: DEFAULT_ARTICLE_IMAGE,
  agriculture: DEFAULT_ARTICLE_IMAGE,
  education: DEFAULT_ARTICLE_IMAGE,
  culture: DEFAULT_ARTICLE_IMAGE,
  clima: DEFAULT_ARTICLE_IMAGE,
  general: DEFAULT_ARTICLE_IMAGE,
};
