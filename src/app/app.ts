import { isPlatformBrowser } from '@angular/common';
import { afterNextRender, Component, inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { FooterComponent } from './core/layout/footer';
import { HeaderComponent } from './core/layout/header';

const HASH_ROUTE_MAP: ReadonlyArray<readonly [string, string]> = [
  ['#customer-madeira', '/pelanggan'],
  ['#pelanggan', '/pelanggan'],
  ['#industry-distribution', '/solusi-trading'],
  ['#solusi-trading', '/solusi-trading'],
  ['#industry-services', '/solusi-jasa'],
  ['#solusi-jasa', '/solusi-jasa'],
  ['#solusi-kustomisasi', '/solusi-kustomisasi'],
  ['#kenali-soficloud', '/kenali-soficloud'],
  ['#apa-itu-soficloud', '/kenali-soficloud'],
  ['#end-to-end-integration', '/end-to-end-integration'],
  ['#e2e-', '/end-to-end-integration'],
  ['#workflow-approval', '/workflow-approval'],
  ['#wfa-', '/workflow-approval'],
  ['#financial-management', '/financial-management'],
  ['#procurement-management', '/procurement-management'],
  ['#sales-management', '/sales-management'],
  ['#inventory-management', '/inventory-management'],
  ['#real-time-business-control', '/real-time-business-control'],
  ['#bc-', '/real-time-business-control'],
  ['#manufacturing', '/manufacturing'],
  ['#production-control', '/production-control'],
  ['#project-cost-management', '/project-cost-management'],
  ['#construction', '/construction'],
  ['#transaction-controls', '/transaction-controls']
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, HeaderComponent, FooterComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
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

  private redirectLegacyHash(hash: string): void {
    if (!hash) {
      return;
    }
    const matched = HASH_ROUTE_MAP.find(([prefix]) => hash.startsWith(prefix));
    if (matched) {
      void this.router.navigateByUrl(matched[1], { replaceUrl: true });
    }
  }
}
