import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { NavigationExportsDropdownComponent, ExportOption } from '../../../shared/components/navigation-exports-dropdown.component';

@Component({
  selector: 'app-afp-navigation',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NavigationExportsDropdownComponent],
  template: `
    <div class="w-screen flex justify-center bg-gray-100">
      <div class="w-7xl flex items-center justify-between border-b border-default">

        <div class="flex-1">
          <!-- Top row: page title on the left -->
          <div class="flex items-center pt-4 pb-2">
            <h1 class="text-xl font-semibold text-heading">{{ pageTitle() }}</h1>
          </div>

          <!-- Tabs row with AppWrite-style underline -->
          <nav class="-mb-px flex bg-white rounded-sm mb-4 p-[2px] w-fit">
            <a routerLink="/afp/cases/linelist"
               routerLinkActive="rounded-sm bg-gray-100"
               class="py-2 px-3 hover:text-heading text-xs">
              Cases &amp; Contacts
            </a>
            <a routerLink="/afp/specimens/linelist"
               routerLinkActive="rounded-sm bg-gray-100"
               class="py-2 px-3 hover:text-heading text-xs">
              Specimens
            </a>
          </nav>
        </div>

        <app-navigation-exports-dropdown
          dropdownId="nav-exports-dropdown"
          [options]="exportOptions" />

      </div>
    </div>
  `,
})
export class AfpNavigationComponent {
  private router = inject(Router);

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  private isCases = computed(() => this.currentUrl().includes('/afp/cases'));

  pageTitle = computed(() => (this.isCases() ? 'Cases & Contacts' : 'Specimens'));

  exportOptions: ExportOption[] = [
    { label: 'Export all Cases & Contacts', action: () => this.onExport('cases') },
    { label: 'Export Environ', action: () => this.onExport('environ') },
  ];

  private onExport(type: string): void {
    this.router.navigate([{ outlets: { modal: ['export-config'] } }], {
      queryParams: { exportType: type },
    });
  }
}
