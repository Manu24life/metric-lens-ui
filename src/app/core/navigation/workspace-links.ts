const reportPath = 'report';
const dataSourcesPath = 'origini-dati';

export const WORKSPACE_SECTIONS = {
  analysis: { path: '', link: '/', label: 'Nuova analisi', icon: 'sparkles' },
  report: { path: reportPath, link: `/${reportPath}`, label: 'I miei report', icon: 'report' },
  dataSources: {
    path: dataSourcesPath,
    link: `/${dataSourcesPath}`,
    label: 'Origini dati',
    icon: 'sliders',
  },
} as const;

export const WORKSPACE_ANCHORS = {
  analysisQuestion: 'analysis-question',
  reportFunnel: 'funnel',
  dataQuality: 'qualita-dati',
} as const;
