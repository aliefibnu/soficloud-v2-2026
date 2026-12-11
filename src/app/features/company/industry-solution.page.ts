import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-industry-solution-page',
  template: `
    <main id="main" class="container section-space">
      <h1>Solusi Industri: {{ slug() }}</h1>
    </main>
  `
})
export class IndustrySolutionPage {
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(this.route.data, { initialValue: this.route.snapshot.data });
  readonly slug = computed(() => String(this.routeData()['slug'] ?? ''));
}
