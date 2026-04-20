import { Component, Input, Output, EventEmitter, ElementRef, ViewChild } from '@angular/core';

@Component({
  selector: 'app-linelist-search',
  standalone: true,
  template: `
    <label [for]="inputId" class="sr-only">Search</label>
    <div
      class="flex flex-wrap items-center gap-1.5 w-full max-w-96 ps-2 pe-2 py-1 bg-neutral-secondary-medium border border-default-medium rounded-base focus-within:ring-1 focus-within:ring-brand focus-within:border-brand shadow-xs cursor-text min-h-[34px]"
      (click)="focusInput()">
      <div class="flex items-center ps-1 pointer-events-none text-body shrink-0">
        <svg class="w-4 h-4" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <path stroke="currentColor" stroke-linecap="round" stroke-width="2"
                d="m21 21-3.5-3.5M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z"/>
        </svg>
      </div>

      @for (tag of values; track tag) {
        <span class="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium bg-brand-softer text-fg-brand-strong text-xs rounded-full shrink-0">
          {{ tag }}
          <button type="button" (click)="removeTag(tag)" class="hover:opacity-70 focus:outline-none" [attr.aria-label]="'Remove ' + tag">
            <svg class="w-2.5 h-2.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        </span>
      }

      <input #inputEl
             [id]="inputId"
             type="text"
             [value]="inputValue"
             (input)="onInput($event)"
             (keydown.enter)="confirmTag()"
             (keydown.backspace)="onBackspace()"
             [class]="'flex-1 bg-transparent border-0 text-heading text-sm focus:outline-none placeholder:text-body py-0.5 ' + (values.length > 0 ? 'min-w-8' : 'min-w-24')"
             [placeholder]="values.length === 0 ? 'Search' : ''">
    </div>
  `,
})
export class LinelistSearchComponent {
  @Input() inputId = 'linelist-search';
  @Input() values: string[] = [];
  @Output() valuesChange = new EventEmitter<string[]>();

  @ViewChild('inputEl') inputEl!: ElementRef<HTMLInputElement>;

  inputValue = '';

  focusInput() {
    this.inputEl?.nativeElement.focus();
  }

  onInput(event: Event) {
    this.inputValue = (event.target as HTMLInputElement).value;
  }

  confirmTag() {
    const tag = this.inputValue.trim();
    if (tag && !this.values.includes(tag)) {
      this.valuesChange.emit([...this.values, tag]);
    }
    this.inputValue = '';
    this.inputEl.nativeElement.value = '';
  }

  onBackspace() {
    if (this.inputValue === '' && this.values.length > 0) {
      this.valuesChange.emit(this.values.slice(0, -1));
    }
  }

  removeTag(tag: string) {
    this.valuesChange.emit(this.values.filter(t => t !== tag));
  }
}
