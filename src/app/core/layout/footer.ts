import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-footer',
  imports: [RouterLink],
  template: `
    <footer class="site-footer">
      <div class="container">
        <p>SOFICloud ERP — PT Inforsys Indonesia</p>
        <nav aria-label="Navigasi footer">
          <a routerLink="/kenali-soficloud">Kenali SOFICloud</a>
          <a routerLink="/pelanggan">Pelanggan</a>
        </nav>
      </div>
    </footer>
  `
})
export class FooterComponent {}
