import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-report',
  imports: [RouterLink],
  templateUrl: './report.html',
  styleUrl: './report.css',
})
export class Report {
  protected readonly kpis = [
    { label: 'Valore delle vendite', value: '8,47 M BRL', detail: 'Somma del valore degli articoli' },
    { label: 'Ordini', value: '56.200', detail: 'Ordini distinti nel periodo' },
    { label: 'Valore medio ordine', value: '151 BRL', detail: 'Valore articoli / ordini' },
    { label: 'Contratti vinti', value: '840', detail: 'Funnel commerciale separato' },
  ];

  protected readonly months = ['Gen', 'Feb', 'Mar', 'Apr', 'Mag', 'Giu', 'Lug', 'Ago'];
  protected readonly ticks = ['1,5 M', '1,0 M', '0,5 M', '0'];
  protected readonly categories = [
    { name: 'Salute e bellezza', value: '2,37 M BRL', share: 100 },
    { name: 'Orologi e regali', value: '2,12 M BRL', share: 89.3 },
    { name: 'Letto, bagno e tavola', value: '2,03 M BRL', share: 85.7 },
    { name: 'Sport e tempo libero', value: '1,95 M BRL', share: 82.2 },
  ];

  protected readonly funnel = [
    { label: 'Lead acquisiti', count: '9000', share: 100 },
    { label: 'Qualificati', count: '4720', share: 52.444 },
    { label: 'Contratti vinti', count: '840', share: 9.333 },
  ];
}
