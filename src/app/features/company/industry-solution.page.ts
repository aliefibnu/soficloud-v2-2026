import { NgOptimizedImage } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

type IndustrySlug = 'trading' | 'jasa' | 'kustomisasi';

interface IndustrySolutionConfig {
  id: string;
  eyebrow: string;
  title: string;
  lead: string;
  image: string;
  imageClass: string;
  alt: string;
  width: number;
  height: number;
  workflowTitle: string;
  workflowDescription: string;
  primaryCtaLabel: string;
  primaryCtaRoute: string;
}

const INDUSTRY_SOLUTIONS: Record<IndustrySlug, IndustrySolutionConfig> = {
  trading: {
    id: 'solusi-trading',
    eyebrow: 'SOFICloud ERP for Trading',
    title: 'Stok Terpantau, Pesanan Siap Dipenuhi.',
    lead: 'Hubungkan Sales Order dengan stok antargudang, pengiriman, dan invoice.',
    image: 'assets/industry-hero/trading-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--trading',
    alt: 'Forklift dan pekerja di lorong gudang dengan rak bertingkat.',
    width: 1672,
    height: 941,
    workflowTitle: 'Dari pesanan hingga pelunasan',
    workflowDescription:
      'Lihat stok tersedia saat menerima Sales Order. Catat reservasi dan perpindahan barang, lalu telusuri Delivery Order dan invoice dari pesanan yang sama.',
    primaryCtaLabel: 'Jelajahi manajemen persediaan',
    primaryCtaRoute: '/inventory-management'
  },
  jasa: {
    id: 'solusi-jasa',
    eyebrow: 'SOFICloud ERP for Services',
    title: 'Dari Kontrak hingga Tagihan Jasa.',
    lead: 'Kelola pekerjaan, approval, dan penagihan sambil memantau margin per proyek jasa.',
    image: 'assets/industry-hero/services-handover.webp',
    imageClass: 'industry-feature-image industry-feature-image--services',
    alt: 'Klien dan project lead meninjau hasil pekerjaan jasa di tablet saat serah terima.',
    width: 1672,
    height: 941,
    workflowTitle: 'Kontrak, pekerjaan, dan margin',
    workflowDescription:
      'Catat lingkup pekerjaan dan biaya proyek. Pantau progres, ajukan persetujuan, dan siapkan tagihan sesuai kontrak. Bandingkan pendapatan dan biaya aktual per proyek jasa.',
    primaryCtaLabel: 'Jelajahi kontrol proyek',
    primaryCtaRoute: '/project-cost-management'
  },
  kustomisasi: {
    id: 'solusi-kustomisasi',
    eyebrow: 'SOFICloud ERP Ready for Customization',
    title: 'ERP yang Mengikuti Cara Kerja Anda.',
    lead: 'Sesuaikan alur persetujuan, dokumen, dan laporan dengan kebutuhan operasional perusahaan.',
    image: 'assets/industry-hero/customization-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--customization',
    alt: 'Tim mendiskusikan alur proyek kustomisasi SOFICloud ERP di ruang rapat.',
    width: 1254,
    height: 1254,
    workflowTitle: 'Petakan kebutuhan sebelum konfigurasi',
    workflowDescription:
      'Mulai dari proses yang sudah berjalan. Tentukan peran pengguna, batas persetujuan, format dokumen, dan laporan yang dibutuhkan. Uji hasil konfigurasi bersama tim menggunakan skenario kerja sehari-hari.',
    primaryCtaLabel: 'Jelajahi workflow dan approval',
    primaryCtaRoute: '/workflow-approval'
  }
};

@Component({
  selector: 'app-industry-solution-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  template: `
    <main id="main" class="industry-solution-page" [attr.data-solution-id]="solution().id">
      <section class="container industry-solution-intro">
        <div>
          <a class="text-link industry-solution-back" routerLink="/" fragment="beranda">
            {{ 'Kembali ke solusi industri' | t }}
          </a>
          <p class="eyebrow">{{ solution().eyebrow | t }}</p>
          <h1>{{ solution().title | t }}</h1>
          <p>{{ solution().lead | t }}</p>
        </div>
        <figure class="first-industry-photo">
          <img
            [class]="solution().imageClass"
            [ngSrc]="solution().image"
            [alt]="solution().alt | t"
            [width]="solution().width"
            [height]="solution().height"
            priority
          >
        </figure>
      </section>

      <section class="container industry-solution-workflow">
        <h2>{{ solution().workflowTitle | t }}</h2>
        <p>{{ solution().workflowDescription | t }}</p>
        <div class="industry-solution-actions">
          <a class="button button--primary" [routerLink]="solution().primaryCtaRoute">
            {{ solution().primaryCtaLabel | t }}
          </a>
          <a class="button button--secondary" routerLink="/" fragment="kontak">
            {{ 'Jadwalkan Demo' | t }}
          </a>
        </div>
      </section>
    </main>
  `
})
export class IndustrySolutionPage {
  private readonly route = inject(ActivatedRoute);
  private readonly routeData = toSignal(this.route.data, { initialValue: this.route.snapshot.data });

  protected readonly solution = computed(() => {
    const rawSlug = String(this.routeData()['slug'] ?? 'trading');
    const slug: IndustrySlug =
      rawSlug === 'jasa' || rawSlug === 'kustomisasi' ? rawSlug : 'trading';
    return INDUSTRY_SOLUTIONS[slug];
  });
}
