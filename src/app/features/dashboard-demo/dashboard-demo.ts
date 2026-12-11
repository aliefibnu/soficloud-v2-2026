import { Component, signal } from '@angular/core';

export type DemoModuleId =
  | 'executive'
  | 'sales'
  | 'procurement'
  | 'inventory'
  | 'finance'
  | 'production';

@Component({
  selector: 'app-dashboard-demo',
  template: `
    <section
      class="dashboard-demo container-wide"
      id="demo-dashboard"
      aria-label="Demo interaktif SOFICloud"
    >
      <h2>Interactive Dashboard Demo ({{ activeModule() }})</h2>
    </section>
  `
})
export class DashboardDemoComponent {
  readonly activeModule = signal<DemoModuleId>('executive');
}
