import { Component } from '@angular/core';
import { DashboardDemoComponent } from '../dashboard-demo/dashboard-demo';

@Component({
  selector: 'app-home-page',
  imports: [DashboardDemoComponent],
  template: `
    <main id="main">
      <section class="container section-space">
        <h1>SOFICloud ERP</h1>
      </section>
      <app-dashboard-demo />
    </main>
  `
})
export class HomePage {}
