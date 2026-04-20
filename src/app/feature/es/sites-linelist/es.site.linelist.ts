import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { EsNavigationComponent } from '../navigation/es.navigation';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { EsSite, generateSites } from '../data/es-fixtures';

@Component({
  selector: 'app-es-site-linelist',
  standalone: true,
  imports: [DatePipe, FlowbiteTooltipDirective, FlowbiteDropdownDirective, EsNavigationComponent, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './es.site.linelist.html',
})
export class EsSiteLinelistComponent {
  private route = inject(ActivatedRoute);

  searchTerms: string[] = [];

  allSites: EsSite[] = generateSites(8)
    .sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());

  constructor() {
    const siteName = this.route.snapshot.paramMap.get('siteName');
    if (siteName) {
      this.searchTerms = [siteName];
      if (!this.allSites.some(s => s.siteName === siteName)) {
        this.allSites = [
          {
            siteName,
            province: 'Katanga',
            district: 'Lubumbashi',
            lastEditedAt: new Date(),
          },
          ...this.allSites,
        ];
      }
    }
  }

  get sites(): EsSite[] {
    if (this.searchTerms.length === 0) return this.allSites;
    return this.allSites.filter(s =>
      this.searchTerms.some(t => s.siteName.toLowerCase().includes(t.toLowerCase())),
    );
  }
}
