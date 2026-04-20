import { Component, Input } from '@angular/core';
import { FlowbiteDropdownDirective } from '../directives/flowbite-dropdown.directive';

export interface ExportOption {
  label: string;
  action: () => void;
}

@Component({
  selector: 'app-navigation-exports-dropdown',
  standalone: true,
  imports: [FlowbiteDropdownDirective],
  template: `
    <div class="relative">
      <button [fbDropdown]="dropdownId" type="button"
              class="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-body bg-white border border-default rounded-sm hover:text-heading hover:bg-neutral-secondary-soft">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
        </svg>
        Exports
        <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div [id]="dropdownId" class="z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow-sm w-56 border border-default">
        <ul class="py-1 text-sm text-body">
          @for (option of options; track option.label) {
            <li>
              <button type="button" (click)="option.action()"
                      class="w-full text-left px-4 py-2 hover:bg-neutral-secondary-soft hover:text-heading">
                {{ option.label }}
              </button>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class NavigationExportsDropdownComponent {
  @Input() dropdownId: string = 'exports-dropdown';
  @Input() options: ExportOption[] = [];
}
