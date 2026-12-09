import { Injectable, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter, map } from 'rxjs';

import { WORKSPACE_SECTIONS } from './workspace-links';

@Injectable({ providedIn: 'root' })
export class WorkspaceNavigation {
  private readonly router = inject(Router);

  readonly items = [
    WORKSPACE_SECTIONS.analysis,
    WORKSPACE_SECTIONS.report,
    WORKSPACE_SECTIONS.dataSources,
    { label: 'Indicatori', icon: 'chart', link: null },
  ] as const;

  readonly section = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.activeSection()),
    ),
    { initialValue: this.activeSection() },
  );

  private activeSection(): string {
    const section: unknown = this.router.routerState.snapshot.root.firstChild?.data['section'];
    return typeof section === 'string' ? section : WORKSPACE_SECTIONS.analysis.label;
  }
}
