import { Component, Input } from '@angular/core';
import { FlowbiteDropdownDirective } from '../directives/flowbite-dropdown.directive';

let nextId = 0;

@Component({
  selector: 'app-linelist-filter',
  standalone: true,
  imports: [FlowbiteDropdownDirective],
  template: `
    <button [id]="triggerId" [fbDropdown]="dropdownId"
            class="shrink-0 inline-flex items-center justify-center text-body bg-neutral-secondary-medium box-border border border-default-medium hover:bg-neutral-tertiary-medium hover:text-heading focus:ring-4 focus:ring-neutral-tertiary shadow-xs rounded-base text-sm px-2.5 py-1.5 focus:outline-none"
            type="button">
      <svg class="w-4 h-4 me-1.5 -ms-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24"
           height="24" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" stroke-linecap="round" stroke-width="1"
              d="M18.796 4H5.204a1 1 0 0 0-.753 1.659l5.302 6.058a1 1 0 0 1 .247.659v4.874a.5.5 0 0 0 .2.4l3 2.25a.5.5 0 0 0 .8-.4v-7.124a1 1 0 0 1 .247-.659l5.302-6.059c.566-.646.106-1.658-.753-1.658Z"/>
      </svg>
      {{ label }}
      <svg class="w-4 h-4 ms-1.5 -me-0.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24"
           height="24" fill="none" viewBox="0 0 24 24">
        <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="m19 9-7 7-7-7"/>
      </svg>
    </button>
    <div [id]="dropdownId"
         class="z-10 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-40">
      <ul class="p-2 text-sm text-body font-normal" [attr.aria-labelledby]="triggerId">
        <li>
          <a href="#"
             class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded text-xs">Option 1</a>
        </li>
        <li>
          <a href="#"
             class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded text-xs">Option 2</a>
        </li>
        <li>
          <a href="#"
             class="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded text-xs">Option 3</a>
        </li>
      </ul>
    </div>
  `,
})
export class LinelistFilterComponent {
  @Input() label = 'Filter by';

  readonly uid = ++nextId;
  readonly triggerId = `linelist-filter-btn-${this.uid}`;
  readonly dropdownId = `linelist-filter-dropdown-${this.uid}`;
}
