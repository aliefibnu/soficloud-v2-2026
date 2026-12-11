import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../i18n/translate.pipe';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  template: `
    <footer class="site-footer">
      <div class="container footer-main">
        <div class="footer-brand-block">
          <a
            class="brand brand-image brand-image--footer"
            routerLink="/"
            aria-label="SOFICloud"
          >
            <img ngSrc="assets/soficloud-logo.png" alt="SOFICloud" width="981" height="228">
          </a>
          <p>
            <strong>PT Inforsys Indonesia</strong><br>
            Orchard Park Blok C No.18<br>
            {{ 'Agung Podomoro Land Batam' | t }}<br>
            Kepulauan Riau 29464, Indonesia
          </p>
          <a href="tel:+627784160250">+62 778 416 0250</a>
          <a href="mailto:hello@inforsys.co.id">hello&#64;inforsys.co.id</a>
        </div>

        <div class="footer-links">
          <h3>{{ 'ABOUT US' | t }}</h3>
          <a routerLink="/kenali-soficloud">{{ 'Kenali SOFICloud' | t }}</a>
          <a routerLink="/" fragment="tentang">{{ 'About Inforsys' | t }}</a>
          <a routerLink="/">{{ 'Terms & Conditions' | t }}</a>
          <a routerLink="/">{{ 'Privacy Policy' | t }}</a>
        </div>

        <div class="footer-links">
          <h3>{{ 'CUSTOMERS' | t }}</h3>
          <a routerLink="/manufacturing">{{ 'Manufacturing' | t }}</a>
          <a routerLink="/solusi-trading">{{ 'Distribution' | t }}</a>
          <a routerLink="/construction">{{ 'Construction & Project' | t }}</a>
          <a routerLink="/solusi-jasa">{{ 'Services' | t }}</a>
        </div>

        <div class="footer-links">
          <h3>{{ 'SUPPORT' | t }}</h3>
          <a routerLink="/" fragment="kontak">{{ 'Software Implementation' | t }}</a>
          <a routerLink="/" fragment="kontak">{{ 'Training & Re-Implementation' | t }}</a>
          <a routerLink="/" fragment="kontak">{{ 'Annual Software Maintenance' | t }}</a>
          <a routerLink="/" fragment="kontak">{{ 'Customize Module' | t }}</a>
        </div>
      </div>

      <div class="container footer-bottom">
        <span>&copy; 1998 - 2026 PT Inforsys Indonesia</span>
        <a routerLink="/" fragment="beranda">{{ 'Kembali ke atas ↑' | t }}</a>
      </div>
    </footer>
  `
})
export class FooterComponent {}
