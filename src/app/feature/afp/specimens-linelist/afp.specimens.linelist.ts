import { Component, inject } from '@angular/core';
import { faker } from '@faker-js/faker';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { AfpNavigationComponent } from '../navigation/afp.navigation';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';

interface SpecimenRecord {
  epid: string;
  dstcol: Date;
  isoresult: 'Suspected Poliovirus' | 'Under Process' | 'Negative';
  itdresult: string[] | null;
  sequencingResult: string[] | null;
  stcond: 'good' | 'bad';
  lastEditedAt: Date;
}

interface CaseGroup {
  caseEpid: string;
  caseName: string;
  caseProvince: string;
  caseDistrict: string;
  specimens: SpecimenRecord[];
}

function randomChars(n: number): string {
  return Array.from({ length: n }, () => faker.string.alpha({ length: 1, casing: 'upper' })).join('');
}

function generateEpid(index: number): string {
  return `CHE-${randomChars(3)}-${randomChars(3)}-26-${String(index).padStart(4, '0')}`;
}

const PROVINCES = ['Katanga', 'Équateur', 'Kasaï', 'Bandundu', 'Maniema', 'Sankuru'];
const DISTRICTS = ['Lubumbashi', 'Kolwezi', 'Mbandaka', 'Kananga', 'Kindu', 'Kikwit', 'Tshikapa', 'Lodja'];
const ISORESULTS = ['Suspected Poliovirus', 'Under Process', 'Negative'] as const;
const ITD_VALUES = ['NSL1', 'NSL2', 'NSL3', 'SL1', 'SL2', 'SL3', 'VDPV1', 'VDPV2', 'VDPV3'];
const WPV_VALUES = ['WPV1', 'WPV2', 'WPV3'];

function generateSpecimens(caseEpid: string, donset: Date): SpecimenRecord[] {
  const specimenCount = faker.number.int({ min: 1, max: 2 });
  return Array.from({ length: specimenCount }, (_, si) => {
    const dstcol = faker.date.soon({ days: 7, refDate: donset });
    const isoresult = faker.helpers.arrayElement(ISORESULTS);
    const itdresult = isoresult === 'Suspected Poliovirus'
      ? faker.helpers.arrayElements(ITD_VALUES, faker.helpers.arrayElement([2, 4]))
      : null;
    const hasNslOrVdpv = itdresult?.some(v => v.startsWith('NSL') || v.startsWith('VDPV')) ?? false;
    const sequencingResult = hasNslOrVdpv
      ? faker.helpers.arrayElements(WPV_VALUES, faker.helpers.arrayElement([1, 2]))
      : null;
    return {
      epid: `${caseEpid}#${String(si + 1).padStart(2, '0')}`,
      dstcol,
      isoresult,
      itdresult,
      sequencingResult,
      stcond: faker.helpers.arrayElement(['good', 'bad'] as const),
      lastEditedAt: dstcol,
    };
  });
}

function generateGroup(index: number): CaseGroup {
  const caseEpid = generateEpid(index);
  const donset = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
  return {
    caseEpid,
    caseName: faker.person.fullName(),
    caseProvince: faker.helpers.arrayElement(PROVINCES),
    caseDistrict: faker.helpers.arrayElement(DISTRICTS),
    specimens: generateSpecimens(caseEpid, donset),
  };
}

function generateGroupWithEpid(epid: string): CaseGroup {
  const donset = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
  return {
    caseEpid: epid,
    caseName: faker.person.fullName(),
    caseProvince: faker.helpers.arrayElement(PROVINCES),
    caseDistrict: faker.helpers.arrayElement(DISTRICTS),
    specimens: generateSpecimens(epid, donset),
  };
}

@Component({
  selector: 'app-afp-specimens-linelist',
  standalone: true,
  imports: [DatePipe, AfpNavigationComponent, FlowbiteTooltipDirective, FlowbiteDropdownDirective, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './afp.specimens.linelist.html',
})
export class AfpSpecimensLinelistComponent {
  private route = inject(ActivatedRoute);

  groupByCase = true;
  searchTerms: string[] = [];

  groups: CaseGroup[] = Array.from({ length: 5 }, (_, i) => generateGroup(i + 1))
    .sort((a, b) => b.specimens[0].lastEditedAt.getTime() - a.specimens[0].lastEditedAt.getTime());

  constructor() {
    const epid = this.route.snapshot.paramMap.get('epid');
    if (epid) {
      this.searchTerms = [epid];
      const epidGroup = generateGroupWithEpid(epid);
      this.groups = [epidGroup, ...this.groups].sort((a, b) =>
        b.specimens[0].lastEditedAt.getTime() - a.specimens[0].lastEditedAt.getTime()
      );
    }
  }

  toggleGroupByCase() {
    this.groupByCase = !this.groupByCase;
  }

  get filteredGroups(): CaseGroup[] {
    if (this.searchTerms.length === 0) return this.groups;
    return this.groups.filter(g =>
      this.searchTerms.some(t => g.caseEpid.toLowerCase().includes(t.toLowerCase()))
    );
  }

  get flatSpecimens(): (SpecimenRecord & { parentEpid: string })[] {
    return this.filteredGroups.flatMap(g =>
      g.specimens.map(s => ({ ...s, parentEpid: g.caseEpid }))
    );
  }
}
