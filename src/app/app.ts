import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FooterComponent } from './core/layout/footer';
import { HeaderComponent } from './core/layout/header';

const HASH_ROUTE_MAP: ReadonlyArray<readonly [string, string, boolean]> = [
  ['#customer-madeira', '/pelanggan', false],
  ['#pelanggan', '/pelanggan', false],
  ['#industry-distribution', '/solusi-trading', false],
  ['#solusi-trading', '/solusi-trading', false],
  ['#industry-services', '/solusi-jasa', false],
  ['#solusi-jasa', '/solusi-jasa', false],
  ['#solusi-kustomisasi', '/solusi-kustomisasi', false],
  ['#kenali-soficloud', '/kenali-soficloud', false],
  ['#apa-itu-soficloud', '/kenali-soficloud', false],
  ['#end-to-end-integration', '/end-to-end-integration', true],
  ['#e2e-', '/end-to-end-integration', true],
  ['#workflow-approval', '/workflow-approval', true],
  ['#wfa-', '/workflow-approval', true],
  ['#financial-management', '/financial-management', true],
  ['#procurement-management', '/procurement-management', true],
  ['#sales-management', '/sales-management', true],
  ['#inventory-management', '/inventory-management', true],
  ['#real-time-business-control', '/real-time-business-control', true],
  ['#bc-', '/real-time-business-control', true],
  ['#manufacturing', '/manufacturing', true],
  ['#production-control', '/production-control', true],
  ['#project-cost-management', '/project-cost-management', true],
  ['#construction', '/construction', true],
  ['#transaction-controls', '/transaction-controls', true]
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    '(window:hashchange)': 'onHashChange()'
  }
})
export class App {
  private readonly router = inject(Router);
  private readonly platformId = inject(PLATFORM_ID);

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId)) {
        return;
      }
      this.redirectLegacyHash(window.location.hash);
    });
  }

  protected onHashChange(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.redirectLegacyHash(window.location.hash);
  }

  private redirectLegacyHash(hash: string): void {
    if (!hash) {
      return;
    }
    const matched = HASH_ROUTE_MAP.find(([prefix]) => hash.startsWith(prefix));
    if (!matched) {
      return;
    }
    const [, targetRoute, preserveFragment] = matched;
    const currentPath = this.router.url.split('#')[0]?.split('?')[0] ?? '/';
    if (currentPath === targetRoute) {
      return;
    }
    const fragment = preserveFragment ? hash.slice(1) : undefined;
    void this.router.navigate([targetRoute], {
      fragment,
      replaceUrl: true
    });
  }
}
