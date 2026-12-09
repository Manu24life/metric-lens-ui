import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

import { WorkspaceNavigation } from '@core/navigation/workspace-navigation';
import { WORKSPACE_ANCHORS, WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';
import { Badge } from '@shared/ui/badge/badge';

@Component({
  selector: 'app-root',
  imports: [RouterLink, RouterLinkActive, RouterOutlet, Badge],
  templateUrl: './app.html',
  styleUrls: ['./app.css', './app-responsive.css'],
})
export class App {
  protected readonly navigation = inject(WorkspaceNavigation);
  protected readonly sections = WORKSPACE_SECTIONS;
  protected readonly anchors = WORKSPACE_ANCHORS;
}
