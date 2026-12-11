import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { filter } from 'rxjs';
import { I18nService, SUPPORTED_LANGUAGES, SupportedLanguage } from '../i18n/i18n.service';
import { TranslatePipe } from '../i18n/translate.pipe';

type HeaderPanel = 'features' | 'solutions' | null;

interface NavLinkItem {
  title: string;
  subtitle: string;
  route: string;
  fragment?: string;
}

const FEATURE_LINKS: readonly NavLinkItem[] = [
  {
    title: 'Financial Management & Accounting',
    subtitle: 'Finance, accounting, cash control',
    route: '/financial-management'
  },
  {
    title: 'Sales & Order Management',
    subtitle: 'Quotation to order and delivery',
    route: '/sales-management'
  },
  {
    title: 'Procurement & Vendor Management',
    subtitle: 'Purchasing and supplier control',
    route: '/procurement-management'
  },
  {
    title: 'Inventory & Warehouse Management',
    subtitle: 'Stock, location, and movement',
    route: '/inventory-management'
  },
  {
    title: 'Manufacturing & Production Control',
    subtitle: 'Planning through production cost',
    route: '/production-control'
  },
  {
    title: 'Project & Cost Management',
    subtitle: 'Budget, progress, profitability',
    route: '/project-cost-management'
  },
  {
    title: 'Transaction Controls',
    subtitle: 'Posted transactions and period locks',
    route: '/transaction-controls'
  },
  {
    title: 'Business Analytics & Reporting',
    subtitle: 'Dashboards and business insight',
    route: '/',
    fragment: 'feature-analytics'
  },
  {
    title: 'Security, Cloud & Auditability',
    subtitle: 'Access, backup, and traceability',
    route: '/',
    fragment: 'feature-security'
  }
];

const SOLUTION_LINKS: readonly NavLinkItem[] = [
  {
    title: 'Manufacturing',
    subtitle: 'Material, planning, production, costing',
    route: '/manufacturing'
  },
  {
    title: 'Distribution & Trading',
    subtitle: 'Sales, purchasing, warehouse, delivery',
    route: '/solusi-trading'
  },
  {
    title: 'Construction & Project',
    subtitle: 'Budget, work progress, billing, cost',
    route: '/construction'
  },
  {
    title: 'Services',
    subtitle: 'Contract, project, approval, profitability',
    route: '/solusi-jasa'
  }
];

@Component({
  selector: 'app-header',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  templateUrl: './header.html',
  host: {
    '(document:click)': 'onDocumentClick($event)',
    '(document:keydown.escape)': 'onEscape()',
    '(window:scroll)': 'onScroll()',
    '(window:resize)': 'onResize()'
  }
})
export class HeaderComponent {
  protected readonly i18n = inject(I18nService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly hostRef = inject(ElementRef<HTMLElement>);

  private readonly featuresTrigger = viewChild<ElementRef<HTMLButtonElement>>('featuresTrigger');
  private readonly solutionsTrigger = viewChild<ElementRef<HTMLButtonElement>>('solutionsTrigger');
  private readonly languageSummary = viewChild<ElementRef<HTMLElement>>('languageSummary');

  protected readonly languages = SUPPORTED_LANGUAGES;
  protected readonly featureLinks = FEATURE_LINKS;
  protected readonly solutionLinks = SOLUTION_LINKS;

  protected readonly activePanel = signal<HeaderPanel>(null);
  protected readonly mobileNavOpen = signal(false);
  protected readonly languagePickerOpen = signal(false);
  protected readonly isScrolled = signal(false);

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef)
      )
      .subscribe(() => {
        this.closeAllMenus();
      });
  }

  protected togglePanel(panel: Exclude<HeaderPanel, null>): void {
    const next = this.activePanel() === panel ? null : panel;
    this.activePanel.set(next);
    if (next) {
      this.languagePickerOpen.set(false);
    }
  }

  protected toggleMobileMenu(): void {
    const next = !this.mobileNavOpen();
    this.mobileNavOpen.set(next);
    if (next) {
      this.languagePickerOpen.set(false);
    }
  }

  protected onLanguageToggle(event: Event): void {
    const details = event.currentTarget as HTMLDetailsElement;
    this.languagePickerOpen.set(details.open);
    if (details.open) {
      this.activePanel.set(null);
      this.mobileNavOpen.set(false);
    }
  }

  protected async selectLanguage(code: SupportedLanguage): Promise<void> {
    await this.i18n.setLanguage(code, true);
    this.languagePickerOpen.set(false);
    this.languageSummary()?.nativeElement.focus();
  }

  protected closeAllMenus(): void {
    this.activePanel.set(null);
    this.mobileNavOpen.set(false);
    this.languagePickerOpen.set(false);
  }

  protected onDocumentClick(event: Event): void {
    const target = event.target as HTMLElement | null;
    if (!target) {
      return;
    }
    const headerEl = this.hostRef.nativeElement.querySelector('header.site-header');
    if (headerEl && !headerEl.contains(target)) {
      this.activePanel.set(null);
      this.languagePickerOpen.set(false);
    }
  }

  protected onEscape(): void {
    const openPanel = this.activePanel();
    if (openPanel) {
      this.activePanel.set(null);
      if (openPanel === 'features') {
        this.featuresTrigger()?.nativeElement.focus();
      } else {
        this.solutionsTrigger()?.nativeElement.focus();
      }
    }
    if (this.languagePickerOpen()) {
      this.languagePickerOpen.set(false);
      this.languageSummary()?.nativeElement.focus();
    }
    if (this.mobileNavOpen()) {
      this.mobileNavOpen.set(false);
    }
  }

  protected onScroll(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    this.isScrolled.set(window.scrollY > 12);
  }

  protected onResize(): void {
    if (!isPlatformBrowser(this.platformId)) {
      return;
    }
    if (window.innerWidth > 960) {
      this.mobileNavOpen.set(false);
    } else {
      this.activePanel.set(null);
    }
  }
}
