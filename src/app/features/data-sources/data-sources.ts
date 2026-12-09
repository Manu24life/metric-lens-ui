import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { WORKSPACE_ANCHORS, WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';
import { Badge } from '@shared/ui/badge/badge';

import { DATA_SOURCES_DEMO } from './data-sources-demo.data';

@Component({
  selector: 'app-data-sources',
  imports: [RouterLink, Badge],
  templateUrl: './data-sources.html',
  styleUrl: './data-sources.css',
})
export class DataSources {
  protected readonly sections = WORKSPACE_SECTIONS;
  protected readonly anchors = WORKSPACE_ANCHORS;
  protected readonly demo = DATA_SOURCES_DEMO;
}
