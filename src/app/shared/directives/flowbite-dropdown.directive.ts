import { AfterViewInit, Directive, Input, OnDestroy, ElementRef } from '@angular/core';
import { Dropdown } from 'flowbite';

@Directive({
  selector: '[fbDropdown]',
  standalone: true,
})
export class FlowbiteDropdownDirective implements AfterViewInit, OnDestroy {
  @Input('fbDropdown') targetId!: string;

  private dropdown: Dropdown | null = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const targetEl = document.getElementById(this.targetId);
    if (targetEl) {
      this.dropdown = new Dropdown(targetEl, this.el.nativeElement);
    }
  }

  ngOnDestroy(): void {
    this.dropdown?.destroy();
  }
}
