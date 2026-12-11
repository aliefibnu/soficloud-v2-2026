import { isPlatformBrowser, NgOptimizedImage } from '@angular/common';
import {
  afterNextRender,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  PLATFORM_ID,
  signal,
  viewChild,
  viewChildren
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { ModalDialogComponent } from '../../shared/ui/modal-dialog';
import { DashboardDemoComponent } from '../dashboard-demo/dashboard-demo';
import {
  CAPABILITY_CARDS,
  CUSTOMER_REEL_ROWS,
  INDUSTRY_SLIDES,
  PRICING_BENEFITS,
  REASON_ITEMS,
  ReasonItem
} from './home.data';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe, ModalDialogComponent, DashboardDemoComponent],
  templateUrl: './home.page.html'
})
export class HomePage {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly destroyRef = inject(DestroyRef);

  private readonly featureTabButtons = viewChildren<ElementRef<HTMLButtonElement>>('featureTabButton');
  private readonly videoFrame = viewChild<ElementRef<HTMLVideoElement>>('videoFrame');

  protected readonly industrySlides = INDUSTRY_SLIDES;
  protected readonly capabilityCards = CAPABILITY_CARDS;
  protected readonly reasonItems = REASON_ITEMS;
  protected readonly customerReelRows = CUSTOMER_REEL_ROWS;
  protected readonly pricingBenefits = PRICING_BENEFITS;

  protected readonly activeIndustryIndex = signal(0);
  protected readonly activeFeatureTab = signal<1 | 2 | 3 | 4>(1);
  protected readonly selectedReason = signal<ReasonItem | null>(null);
  protected readonly videoOpen = signal(false);
  protected readonly canAnimateReels = signal(false);
  protected readonly reelsPaused = signal(false);

  protected readonly selectedIndustryLabel = computed(
    () => this.industrySlides[this.activeIndustryIndex()]?.selectLabel ?? ''
  );

  constructor() {
    afterNextRender(() => {
      if (!isPlatformBrowser(this.platformId) || typeof window.matchMedia !== 'function') {
        return;
      }
      const mediaQuery = window.matchMedia(
        '(min-width: 761px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
      );
      this.canAnimateReels.set(mediaQuery.matches);
      const listener = (event: MediaQueryListEvent) => {
        this.canAnimateReels.set(event.matches);
      };
      mediaQuery.addEventListener('change', listener);
      this.destroyRef.onDestroy(() => {
        mediaQuery.removeEventListener('change', listener);
      });
    });
  }

  protected onIndustrySelect(event: Event): void {
    const select = event.currentTarget as HTMLSelectElement;
    const index = Number(select.value);
    if (!Number.isNaN(index) && index >= 0 && index < this.industrySlides.length) {
      this.activeIndustryIndex.set(index);
    }
  }

  protected stepIndustry(step: -1 | 1): void {
    const total = this.industrySlides.length;
    const next = (this.activeIndustryIndex() + step + total) % total;
    this.activeIndustryIndex.set(next);
  }

  protected selectFeatureTab(tab: 1 | 2 | 3 | 4): void {
    this.activeFeatureTab.set(tab);
  }

  protected onFeatureTabKeydown(event: KeyboardEvent, index: number): void {
    const total = 4;
    let nextIndex = index;
    if (event.key === 'ArrowRight') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }
    event.preventDefault();
    const tabNumber = (nextIndex + 1) as 1 | 2 | 3 | 4;
    this.activeFeatureTab.set(tabNumber);
    this.featureTabButtons()[nextIndex]?.nativeElement.focus();
  }

  protected openReason(reason: ReasonItem): void {
    this.selectedReason.set(reason);
  }

  protected closeReason(): void {
    this.selectedReason.set(null);
  }

  protected toggleReelsMotion(): void {
    this.reelsPaused.update((paused) => !paused);
  }

  protected openVideoDialog(): void {
    this.videoOpen.set(true);
    const video = this.videoFrame()?.nativeElement;
    if (video) {
      void video.play().catch(() => undefined);
    }
  }

  protected closeVideoDialog(): void {
    this.videoOpen.set(false);
  }

  protected onVideoDialogClosed(): void {
    this.videoOpen.set(false);
    const video = this.videoFrame()?.nativeElement;
    if (video) {
      video.pause();
      video.currentTime = 0;
    }
  }
}
