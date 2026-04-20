import { Component, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { IvdpvNavigationComponent } from '../navigation/ivdpv.navigation';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';
import { IvdpvCase, IvdpvFollowup, IvdpvSpecimen, generateCases, generateCaseWithEpid } from '../data/ivdpv-fixtures';

interface FollowupGroup {
  followupEpid: string;
  caseEpid: string;
  caseName: string;
  province: string;
  district: string;
  specimens: IvdpvSpecimen[];
}

@Component({
  selector: 'app-ivdpv-specimens-linelist',
  standalone: true,
  imports: [DatePipe, IvdpvNavigationComponent, FlowbiteTooltipDirective, FlowbiteDropdownDirective, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './ivdpv.specimens.linelist.html',
})
export class IvdpvSpecimensLinelistComponent {
  private route = inject(ActivatedRoute);

  groupByFollowup = true;
  searchTerms: string[] = [];

  private cases: IvdpvCase[] = generateCases(5);

  groups: FollowupGroup[] = this.flattenToGroups(this.cases);

  constructor() {
    const epid = this.route.snapshot.paramMap.get('epid');
    if (epid) {
      this.searchTerms = [epid];
      const alreadyPresent = this.groups.some(g => g.followupEpid === epid || g.caseEpid === epid);
      if (!alreadyPresent) {
        const caseEpid = epid.includes('.F') ? epid.split('.F')[0] : epid;
        const extra = generateCaseWithEpid(caseEpid);
        this.cases = [extra, ...this.cases];
        this.groups = this.flattenToGroups(this.cases);
      }
    }
    this.groups.sort((a, b) =>
      (b.specimens[0]?.lastEditedAt?.getTime() ?? 0) - (a.specimens[0]?.lastEditedAt?.getTime() ?? 0),
    );
  }

  toggleGroupByFollowup() {
    this.groupByFollowup = !this.groupByFollowup;
  }

  get filteredGroups(): FollowupGroup[] {
    const groupsWithSpecimens = this.groups.filter(g => g.specimens.length > 0);
    if (this.searchTerms.length === 0) return groupsWithSpecimens;
    return groupsWithSpecimens.filter(g =>
      this.searchTerms.some(t =>
        g.followupEpid.toLowerCase().includes(t.toLowerCase()) ||
        g.caseEpid.toLowerCase().includes(t.toLowerCase()),
      ),
    );
  }

  get flatSpecimens(): (IvdpvSpecimen & { parentFollowupEpid: string; parentCaseEpid: string })[] {
    return this.filteredGroups.flatMap(g =>
      g.specimens.map(s => ({
        ...s,
        parentFollowupEpid: g.followupEpid,
        parentCaseEpid: g.caseEpid,
      })),
    );
  }

  private flattenToGroups(cases: IvdpvCase[]): FollowupGroup[] {
    return cases.flatMap(c =>
      c.followups.map<FollowupGroup>((f: IvdpvFollowup) => ({
        followupEpid: f.epid,
        caseEpid: c.epid,
        caseName: c.name,
        province: f.province,
        district: f.district,
        specimens: f.specimens,
      })),
    );
  }
}
