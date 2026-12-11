import { isPlatformBrowser } from '@angular/common';
import {
  Component,
  effect,
  ElementRef,
  inject,
  input,
  output,
  PLATFORM_ID,
  viewChild
} from '@angular/core';

@Component({
  selector: 'app-modal-dialog',
  host: {
    class: 'contents'
  },
  template: `
    <dialog
      #dialogEl
      [attr.aria-label]="title() || null"
      [attr.aria-labelledby]="titleId() || null"
      (click)="onBackdropClick($event)"
      (close)="onNativeClose()"
    >
      <ng-content />
    </dialog>
  `
})
export class ModalDialogComponent {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly dialogRef = viewChild<ElementRef<HTMLDialogElement>>('dialogEl');

  readonly open = input(false);
  readonly title = input('');
  readonly titleId = input('');
  readonly closed = output<void>();

  constructor() {
    effect(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      const dialog = this.dialogRef()?.nativeElement;
      if (!dialog) {
        return;
      }
      if (this.open() && !dialog.open) {
        dialog.showModal();
      } else if (!this.open() && dialog.open) {
        dialog.close();
      }
    });
  }

  protected onBackdropClick(event: MouseEvent): void {
    const dialog = this.dialogRef()?.nativeElement;
    if (dialog && event.target === dialog) {
      dialog.close();
    }
  }

  protected onNativeClose(): void {
    this.closed.emit();
  }
}
