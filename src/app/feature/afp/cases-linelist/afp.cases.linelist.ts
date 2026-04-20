import { Component } from '@angular/core';
import { faker } from '@faker-js/faker';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FlowbiteTooltipDirective } from '../../../shared/directives/flowbite-tooltip.directive';
import { FlowbiteDropdownDirective } from '../../../shared/directives/flowbite-dropdown.directive';
import { AfpNavigationComponent } from '../navigation/afp.navigation';
import { LinelistSearchComponent } from '../../../shared/components/linelist-search.component';
import { LinelistFilterComponent } from '../../../shared/components/linelist-filter.component';
import { TimeAgoPipe } from '../../../shared/pipes/time-ago.pipe';

interface CaseRecord {
  epid: string;
  name: string;
  donset: Date;
  province: string;
  district: string;
  specimens: string[];
  adeq: 'adeq' | 'inadeq' | 'pending';
  finalrest: string[];
  lastEditedAt: Date;
}

function randomChars(n: number): string {
  return Array.from({ length: n }, () => faker.string.alpha({ length: 1, casing: 'upper' })).join('');
}

function generateEpid(index: number): string {
  return `CHE-${randomChars(3)}-${randomChars(3)}-26-${String(index).padStart(4, '0')}`;
}

const FINALREST_VALUES = ['NSL1', 'NSL2', 'NSL3', 'SL1', 'SL2', 'SL3', 'VDPV1', 'VDPV2', 'VDPV3'];
const PROVINCES = ['Katanga', 'Équateur', 'Kasaï', 'Bandundu', 'Maniema', 'Sankuru'];
const DISTRICTS = ['Lubumbashi', 'Kolwezi', 'Mbandaka', 'Kananga', 'Kindu', 'Kikwit', 'Tshikapa', 'Lodja'];

@Component({
  selector: 'app-afp-cases-linelist',
  standalone: true,
  imports: [DatePipe, RouterLink, FlowbiteTooltipDirective, AfpNavigationComponent, FlowbiteDropdownDirective, LinelistSearchComponent, LinelistFilterComponent, TimeAgoPipe],
  host: {
    class: 'flex items-center justify-center flex-col',
  },
  templateUrl: './afp.cases.linelist.html',
})
export class AfpCasesLinelistComponent {
  searchTerms: string[] = [];

  cases: CaseRecord[] = Array.from({ length: 10 }, (_, i) => {
    const donset = faker.date.between({ from: '2026-01-01', to: '2026-04-17' });
    return {
      epid: generateEpid(i + 1),
      name: faker.person.fullName(),
      donset,
      province: faker.helpers.arrayElement(PROVINCES),
      district: faker.helpers.arrayElement(DISTRICTS),
      specimens: Array.from({ length: faker.number.int({ min: 0, max: 2 }) }, (_, si) => `${generateEpid(i + 1)}#${String(si + 1).padStart(2, '0')}`),
      adeq: faker.helpers.arrayElement(['adeq', 'inadeq', 'pending'] as const),
      finalrest: faker.helpers.arrayElements(FINALREST_VALUES, { min: 1, max: 2 }),
      lastEditedAt: donset,
    };
  }).sort((a, b) => b.lastEditedAt.getTime() - a.lastEditedAt.getTime());
}
