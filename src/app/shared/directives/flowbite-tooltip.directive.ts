import { AfterViewInit, Directive, ElementRef, Input, OnDestroy } from '@angular/core';
import { Tooltip } from 'flowbite';

@Directive({
  selector: '[fbTooltip]',
  standalone: true,
})
export class FlowbiteTooltipDirective implements AfterViewInit, OnDestroy {
  @Input('fbTooltip') tooltipId!: string;

  private tooltip: Tooltip | null = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    const targetEl = document.getElementById(this.tooltipId);
    if (targetEl) {
      this.tooltip = new Tooltip(targetEl, this.el.nativeElement, { triggerType: 'hover' });
    }
  }

  ngOnDestroy(): void {
    this.tooltip?.destroy();
  }
}
