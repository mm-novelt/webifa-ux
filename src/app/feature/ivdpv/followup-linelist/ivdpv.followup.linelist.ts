import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { IvdpvNavigationComponent } from '../navigation/ivdpv.navigation';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { IvdpvCase, IvdpvFollowup, generateCases, generateCaseWithEpid } from '../data/ivdpv-fixtures';

@Component({
  selector: 'app-ivdpv-followup-linelist',
  standalone: true,
  imports: [DatePipe, RouterLink, IvdpvNavigationComponent, FlowbiteTooltipDirective, FlowbiteDropdownDirective, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './ivdpv.followup.linelist.html',
})
export class IvdpvFollowupLinelistComponent {
  private route = inject(ActivatedRoute);

  groupByCase = true;
  searchTerms: string[] = [];

  cases: IvdpvCase[] = generateCases(5)
    .sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());

  constructor() {
    const epid = this.route.snapshot.paramMap.get('epid');
    if (epid) {
      this.searchTerms = [epid];
      if (!this.cases.some(c => c.epid === epid)) {
        this.cases = [generateCaseWithEpid(epid), ...this.cases]
          .sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());
      }
    }
  }

  toggleGroupByCase() {
    this.groupByCase = !this.groupByCase;
  }

  get filteredCases(): IvdpvCase[] {
    if (this.searchTerms.length === 0) return this.cases;
    return this.cases.filter(c =>
      this.searchTerms.some(t => c.epid.toLowerCase().includes(t.toLowerCase())),
    );
  }

  get flatFollowups(): (IvdpvFollowup & { parentEpid: string })[] {
    return this.filteredCases.flatMap(c =>
      c.followups.map(f => ({ ...f, parentEpid: c.epid })),
    );
  }
}
