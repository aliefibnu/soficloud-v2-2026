import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { I18nService, SUPPORTED_LANGUAGES } from '../i18n/i18n.service';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <a class="skip-link" href="#main">Lewati ke konten utama</a>
    <header class="site-header">
      <div class="header-inner">
        <a class="brand" routerLink="/" aria-label="SOFICloud, kembali ke beranda">
          <strong>SOFICloud</strong>
        </a>
        <nav class="desktop-nav" aria-label="Navigasi utama">
          <a routerLink="/">Beranda</a>
          <a routerLink="/financial-management">Financial</a>
          <a routerLink="/procurement-management">Procurement</a>
          <a routerLink="/sales-management">Sales</a>
          <a routerLink="/inventory-management">Inventory</a>
          <a routerLink="/manufacturing">Manufacturing</a>
          <a routerLink="/construction">Construction</a>
        </nav>
        <div>
          @for (item of languages; track item.code) {
            <button
              type="button"
              [attr.aria-pressed]="i18n.language() === item.code"
              (click)="i18n.setLanguage(item.code)"
            >
              {{ item.shortLabel }}
            </button>
          }
        </div>
      </div>
    </header>
  `
})
export class HeaderComponent {
  protected readonly i18n = inject(I18nService);
  protected readonly languages = SUPPORTED_LANGUAGES;
}
