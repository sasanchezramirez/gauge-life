export type GaugeId = 'implications' | 'expressions' | 'fundamentals';
export type FilterGaugeId = 'all' | GaugeId;

export interface GaugeMeta {
  id: FilterGaugeId;
  symbol: string;
  name: string;
  shortName: string;
  href: string;
  angle: number;
  readout: string;
  lead: string;
  note: string;
}

export const SITE = {
  title: 'Gauge Life',
  author: 'Santiago Sánchez Ramírez',
  description:
    'Espacio donde los aspectos de mi vida creativa, técnica y reflexiva se reúnen desde múltiples marcos de referencia.',
  url: 'https://gaugelife.me',
  location: 'Medellín, Colombia',
  email: 'email.gaugelife@gmail.com',
  github: 'https://github.com/sasanchezramirez',
  linkedin: 'https://www.linkedin.com/in/sasanchezra/',
} as const;

export const GAUGES: Record<FilterGaugeId, GaugeMeta> = {
  all: {
    id: 'all',
    symbol: 'φ₀',
    name: 'Invariante',
    shortName: 'Invariante',
    href: '/',
    angle: 0,
    readout: 'θ = 0° · vista íntegra',
    lead: 'Ninguna representación estática agota una vida. Aquí conviven los sistemas que construyo, la física que me inquieta y los textos con los que intento nombrarlo.',
    note: 'Mostrando todas las áreas sin reducir una a otra. Elige un marco superior para observar desde un parámetro específico.',
  },
  implications: {
    id: 'implications',
    symbol: 'φ₁',
    name: 'Implicaciones',
    shortName: 'Implicaciones',
    href: '/implicaciones/',
    angle: 60,
    readout: 'θ = 60° · ingeniería y sistemas',
    lead: 'Mi voluntad creadora traducida en software, hardware e intentos de aprender haciendo. Proyectos nacidos del aburrimiento, la frustración o una pregunta concreta.',
    note: 'Marco técnico: proyectos con documentación multipágina, decisiones de arquitectura reales y experimentos interactivos.',
  },
  expressions: {
    id: 'expressions',
    symbol: 'φ₂',
    name: 'Expresiones',
    shortName: 'Expresiones',
    href: '/expresiones/',
    angle: 135,
    readout: 'θ = 135° · literatura, música y pintura',
    lead: 'Poemas, lecturas de canciones y primeros trazos al óleo. Un registro sin pretensiones de lo que ocurre cuando pensar no basta y toca sentir.',
    note: 'Marco íntimo: tipografía editorial dedicada, pensada para leerse despacio y sin ruido lateral.',
  },
  fundamentals: {
    id: 'fundamentals',
    symbol: 'φ₃',
    name: 'Fundamentos',
    shortName: 'Fundamentos',
    href: '/fundamentos/',
    angle: 225,
    readout: 'θ = 225° · física y filosofía',
    lead: 'Los puentes entre ecuaciones y experiencia: dilatación temporal, atenuación óptica en la atmósfera y la pregunta por el observador.',
    note: 'Marco conceptual: textos y modelos donde la ingeniería nace de una pregunta física o filosófica.',
  },
};

export const GAUGE_LIST: GaugeMeta[] = [
  GAUGES.all,
  GAUGES.implications,
  GAUGES.expressions,
  GAUGES.fundamentals,
];

const MONTHS_ES = [
  'Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
  'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic',
];

export function formatShortDate(date: Date): string {
  const month = MONTHS_ES[date.getUTCMonth()] ?? '';
  const year = date.getUTCFullYear();
  return `${month} ${year}`;
}

export function formatLongDate(date: Date): string {
  return new Intl.DateTimeFormat('es-CO', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
