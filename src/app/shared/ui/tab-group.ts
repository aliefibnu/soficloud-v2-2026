import { Component, computed, ElementRef, input, model, viewChildren } from '@angular/core';

export interface TabItem {
  id: string;
  label: string;
}

@Component({
  selector: 'app-tab-group',
  template: `
    <div class="tab-group" [attr.aria-label]="ariaLabel()">
      <div role="tablist" [attr.aria-label]="ariaLabel()">
        @for (tab of tabs(); track tab.id; let index = $index) {
          <button
            #tabButton
            type="button"
            role="tab"
            [id]="prefix() + '-tab-' + tab.id"
            [attr.aria-selected]="resolvedActiveId() === tab.id"
            [attr.aria-controls]="prefix() + '-panel-' + tab.id"
            [attr.tabindex]="resolvedActiveId() === tab.id ? 0 : -1"
            (click)="selectTab(tab.id)"
            (keydown)="onKeydown($event, index)"
          >
            {{ tab.label }}
          </button>
        }
      </div>
      <ng-content />
    </div>
  `
})
export class TabGroupComponent {
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('tabButton');

  readonly tabs = input.required<readonly TabItem[]>();
  readonly ariaLabel = input('Tabs');
  readonly prefix = input('tabs');
  readonly activeId = model('');

  readonly resolvedActiveId = computed(() => {
    const current = this.activeId();
    const list = this.tabs();
    if (current && list.some((tab) => tab.id === current)) {
      return current;
    }
    return list[0]?.id ?? '';
  });

  selectTab(id: string): void {
    this.activeId.set(id);
  }

  protected onKeydown(event: KeyboardEvent, index: number): void {
    const list = this.tabs();
    if (!list.length) {
      return;
    }

    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % list.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + list.length) % list.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = list.length - 1;
    } else {
      return;
    }

    event.preventDefault();
    const nextTab = list[nextIndex];
    if (nextTab) {
      this.activeId.set(nextTab.id);
      this.tabButtons()[nextIndex]?.nativeElement.focus();
    }
  }
}
