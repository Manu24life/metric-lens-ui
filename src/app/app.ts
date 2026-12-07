import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './app-responsive.css'],
})
export class App {
  private readonly router = inject(Router);

  protected readonly navigation = [
    { label: 'Nuova analisi', icon: 'sparkles', path: '/' },
    { label: 'I miei report', icon: 'report', path: '/report' },
    { label: 'Origini dati', icon: 'sliders', path: '/origini-dati' },
    { label: 'Indicatori', icon: 'chart', path: null },
  ];

  protected readonly section = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.router.routerState.snapshot.root.firstChild?.data['section'] ?? 'Nuova analisi'),
    ),
    { initialValue: 'Nuova analisi' },
  );
}
