import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-export-config-modal',
  standalone: true,
  imports: [FormsModule],
  template: `
    <!-- Overlay -->
    <div class="fixed inset-0 z-50 flex items-center justify-center">
      <div class="absolute inset-0 bg-gray-500/40" (click)="close()"></div>

      <!-- Modal -->
      <div class="relative z-10 w-full max-w-lg bg-white rounded-lg shadow-xl border border-default mx-4">

        <!-- Header -->
        <div class="flex items-center justify-between p-5 border-b border-default rounded-t">
          <h3 class="text-lg font-semibold text-heading">Configure Export</h3>
          <button type="button" (click)="close()"
                  class="text-body bg-transparent hover:bg-neutral-secondary-soft hover:text-heading rounded-lg text-sm w-8 h-8 inline-flex justify-center items-center">
            <svg class="w-3 h-3" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 14">
              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="m1 1 6 6m0 0 6 6M7 7l6-6M7 7l-6 6"/>
            </svg>
          </button>
        </div>

        <!-- Body -->
        <div class="p-5 space-y-5">

          <!-- Date range -->
          <div class="grid grid-cols-2 gap-4">
            <div>
              <label class="block mb-1.5 text-sm font-medium text-heading">From</label>
              <input type="date" [(ngModel)]="form.dateFrom"
                     class="bg-gray-50 border border-default text-body text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />
            </div>
            <div>
              <label class="block mb-1.5 text-sm font-medium text-heading">To</label>
              <input type="date" [(ngModel)]="form.dateTo"
                     class="bg-gray-50 border border-default text-body text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />
            </div>
          </div>

          <!-- Published status -->
          <div>
            <label class="block mb-1.5 text-sm font-medium text-heading">Published Status</label>
            <select [(ngModel)]="form.publishedStatus"
                    class="bg-gray-50 border border-default text-body text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5">
              <option value="">All</option>
              <option value="published">Published</option>
              <option value="unpublished">Unpublished</option>
              <option value="draft">Draft</option>
            </select>
          </div>

          <!-- Filter area -->
          <div>
            <label class="block mb-1.5 text-sm font-medium text-heading">Filter Area</label>
            <input type="text" [(ngModel)]="form.filterArea" placeholder="e.g. Region, District…"
                   class="bg-gray-50 border border-default text-body text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5" />
          </div>

        </div>

        <!-- Footer -->
        <div class="flex items-center justify-end gap-3 p-5 border-t border-default rounded-b">
          <button type="button" (click)="close()"
                  class="py-2.5 px-5 text-sm font-medium text-body bg-white rounded-lg border border-default hover:bg-neutral-secondary-soft hover:text-heading">
            Cancel
          </button>
          <button type="button" (click)="runExport()"
                  class="py-2.5 px-5 text-sm font-medium text-white rounded-lg"
                  style="background-color: #008ac4;">
            Export
          </button>
        </div>

      </div>
    </div>
  `,
})
export class ExportConfigModalComponent {
  private router = inject(Router);

  form = {
    dateFrom: '',
    dateTo: '',
    publishedStatus: '',
    filterArea: '',
  };

  close(): void {
    this.router.navigate([{ outlets: { modal: null } }]);
  }

  runExport(): void {
    console.log('Launching export with config:', this.form);
    this.close();
  }
}
