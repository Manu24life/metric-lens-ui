import { WORKSPACE_ANCHORS, WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';

interface ReportPreview {
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly report?: {
    readonly link: typeof WORKSPACE_SECTIONS.report.link;
    readonly fragment?: string;
  };
}

const previews: readonly ReportPreview[] = [
  {
    category: 'Performance',
    report: { link: WORKSPACE_SECTIONS.report.link },
    title: 'Il ritmo delle vendite',
    description: 'Volumi, valore degli ordini e categorie.',
  },
  {
    category: 'Marketing Funnel',
    report: {
      link: WORKSPACE_SECTIONS.report.link,
      fragment: WORKSPACE_ANCHORS.reportFunnel,
    },
    title: 'Dal contatto al contratto',
    description: 'Lead, conversioni e canali di acquisizione.',
  },
  {
    category: 'Customer Experience',
    title: 'Ogni consegna conta',
    description: 'Puntualità e andamento delle consegne.',
  },
];

export const ANALYSIS_DEMO = {
  initialQuestion:
    'Come sono andate le vendite nel 2018?\nMostra il trend mensile e le categorie principali.',
  suggestions: [
    'Andamento delle vendite',
    'Conversione del funnel',
    'Puntualità delle consegne',
  ],
  previews,
} as const;
