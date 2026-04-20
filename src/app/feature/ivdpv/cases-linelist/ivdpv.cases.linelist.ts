import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { IvdpvNavigationComponent } from '../navigation/ivdpv.navigation';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { IvdpvCase, generateCases } from '../data/ivdpv-fixtures';

@Component({
  selector: 'app-ivdpv-cases-linelist',
  standalone: true,
  imports: [DatePipe, RouterLink, FlowbiteTooltipDirective, FlowbiteDropdownDirective, IvdpvNavigationComponent, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './ivdpv.cases.linelist.html',
})
export class IvdpvCasesLinelistComponent {
  searchTerms: string[] = [];

  cases: IvdpvCase[] = generateCases(10)
    .sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());
}
