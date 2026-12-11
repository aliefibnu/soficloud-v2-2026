import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';
import { CUSTOMER_GALLERY_LOGOS } from './customers.data';

@Component({
  selector: 'app-customers-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  template: `
    <main id="main" class="customer-directory" aria-labelledby="customer-directory-title">
      <section class="customer-directory-hero">
        <div class="container customer-directory-intro">
          <div class="customer-directory-copy">
            <a class="text-link customer-directory-back" routerLink="/" fragment="tentang">
              {{ 'Kembali ke Beranda' | t }}
            </a>
            <h1 id="customer-directory-title">
              {{ 'Kepercayaan dari' | t }} <span>{{ 'Berbagai Industri' | t }}</span>
            </h1>
            <p>{{ 'Setiap perusahaan punya cara kerja dan kebutuhan yang berbeda. Dari lantai produksi hingga kantor keuangan, Inforsys mendampingi tim pelanggan dalam menghubungkan proses, merapikan alur kerja, dan menyiapkan informasi untuk keputusan sehari-hari.' | t }}</p>
          </div>
          <figure class="customer-directory-photo">
            <img
              ngSrc="assets/customer-gallery/operations-team.webp"
              [alt]="'Ilustrasi tim operasional dan keuangan berdiskusi di area produksi.' | t"
              width="1200"
              height="800"
              priority
            >
          </figure>
        </div>
      </section>

      <section class="customer-directory-gallery" aria-labelledby="customer-gallery-title">
        <div class="container">
          <h2 id="customer-gallery-title">{{ 'Pelanggan Inforsys' | t }}</h2>
          <ul class="customer-directory-grid">
            @for (logo of logos; track logo.src) {
              <li>
                <img
                  [class.sanipak-logo]="logo.isSanipak"
                  [ngSrc]="logo.src"
                  [alt]="logo.alt"
                  [width]="logo.width"
                  [height]="logo.height"
                >
              </li>
            }
          </ul>
        </div>
      </section>
    </main>
  `
})
export class CustomersPage {
  protected readonly logos = CUSTOMER_GALLERY_LOGOS;
}
