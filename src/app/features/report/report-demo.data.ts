export const REPORT_DEMO = {
  originalQuestion:
    'Come sono andate le vendite nel 2018? Mostra il trend mensile e le categorie principali.',
  kpis: [
    { label: 'Valore delle vendite', value: '8,47 M BRL', detail: 'Somma del valore degli articoli' },
    { label: 'Ordini', value: '56.200', detail: 'Ordini distinti nel periodo' },
    { label: 'Valore medio ordine', value: '151 BRL', detail: 'Valore articoli / ordini' },
    { label: 'Contratti vinti', value: '840', detail: 'Funnel commerciale separato' },
  ],
  months: ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago'],
  ticks: ['1,5 M', '1,0 M', '0,5 M', '0'],
  funnel: [
    { label: 'Lead acquisiti', count: '9000', share: 100 },
    { label: 'Qualificati', count: '4720', share: 52.444 },
    { label: 'Contratti vinti', count: '840', share: 9.333 },
  ],
} as const;
