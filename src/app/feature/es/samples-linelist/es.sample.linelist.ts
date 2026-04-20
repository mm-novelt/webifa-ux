import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { EsNavigationComponent } from '../navigation/es.navigation';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { EsSample, generateSites, generateSamples } from '../data/es-fixtures';

@Component({
  selector: 'app-es-sample-linelist',
  standalone: true,
  imports: [DatePipe, RouterLink, FlowbiteTooltipDirective, FlowbiteDropdownDirective, EsNavigationComponent, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './es.sample.linelist.html',
})
export class EsSampleLinelistComponent {
  searchTerms: string[] = [];

  private sites = generateSites(8);

  samples: EsSample[] = generateSamples(12, this.sites)
    .sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());
}
