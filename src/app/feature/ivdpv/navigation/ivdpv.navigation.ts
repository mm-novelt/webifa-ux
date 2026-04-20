import { Component, computed, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { NavigationExportsDropdownComponent, ExportOption } from '../../../shared/components/navigation-exports-dropdown.component';

type IvdpvSection = 'cases' | 'followup' | 'specimens';

@Component({
  selector: 'app-ivdpv-navigation',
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
            <a routerLink="/ivdpv/cases/linelist"
               routerLinkActive="rounded-sm bg-gray-100"
               class="py-2 px-3 hover:text-heading text-xs">
              IVDP Cases
            </a>
            <a routerLink="/ivdpv/followup/linelist"
               routerLinkActive="rounded-sm bg-gray-100"
               class="py-2 px-3 hover:text-heading text-xs">
              Investigations
            </a>
            <a routerLink="/ivdpv/specimens/linelist"
               routerLinkActive="rounded-sm bg-gray-100"
               class="py-2 px-3 hover:text-heading text-xs">
              Specimens
            </a>
          </nav>
        </div>

        <app-navigation-exports-dropdown
          dropdownId="ivdpv-nav-exports-dropdown"
          [options]="exportOptions()" />

      </div>
    </div>
  `,
})
export class IvdpvNavigationComponent {
  private router = inject(Router);

  private currentUrl = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  private section = computed<IvdpvSection>(() => {
    const url = this.currentUrl();
    if (url.includes('/ivdpv/followup')) return 'followup';
    if (url.includes('/ivdpv/specimens')) return 'specimens';
    return 'cases';
  });

  pageTitle = computed(() => {
    switch (this.section()) {
      case 'followup': return 'Investigations';
      case 'specimens': return 'Specimens';
      default: return 'IVDP Cases';
    }
  });

  exportOptions = computed<ExportOption[]>(() => {
    switch (this.section()) {
      case 'followup':
        return [
          { label: 'Export all Investigations', action: () => this.onExport('ivdpv-followup') },
          { label: 'Export Investigations by Case', action: () => this.onExport('ivdpv-followup-by-case') },
        ];
      case 'specimens':
        return [
          { label: 'Export all Specimens', action: () => this.onExport('ivdpv-specimens') },
          { label: 'Export Specimens by Investigation', action: () => this.onExport('ivdpv-specimens-by-followup') },
        ];
      default:
        return [
          { label: 'Export all IVDP Cases', action: () => this.onExport('ivdpv-cases') },
          { label: 'Export Cases by Classification', action: () => this.onExport('ivdpv-cases-by-classification') },
        ];
    }
  });

  private onExport(type: string): void {
    this.router.navigate([{ outlets: { modal: ['export-config'] } }], {
      queryParams: { exportType: type },
    });
  }
}
