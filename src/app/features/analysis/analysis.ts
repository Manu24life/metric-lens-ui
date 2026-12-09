import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

import { WORKSPACE_ANCHORS, WORKSPACE_SECTIONS } from '@core/navigation/workspace-links';
import { Badge } from '@shared/ui/badge/badge';

import { ANALYSIS_DEMO } from './analysis-demo.data';

@Component({
  selector: 'app-analysis',
  imports: [RouterLink, Badge],
  templateUrl: './analysis.html',
  styleUrl: './analysis.css',
})
export class Analysis {
  protected readonly sections = WORKSPACE_SECTIONS;
  protected readonly anchors = WORKSPACE_ANCHORS;
  protected readonly demo = ANALYSIS_DEMO;
}
