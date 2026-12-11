import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

interface AboutSection {
  id?: string;
  align: 'left' | 'right';
  image: string;
  alt: string;
  eyebrow?: string;
  isMainHeading?: boolean;
  heading: string;
  headingAccent?: string;
  paragraphs: readonly string[];
  ctaLabel?: string;
}

const ABOUT_SECTIONS: readonly AboutSection[] = [
  {
    id: 'kenali-soficloud',
    align: 'left',
    image: 'assets/soficloud-overview.webp',
    alt: 'Tim keuangan dan operasional meninjau data bisnis bersama',
    isMainHeading: true,
    heading: 'Apa itu',
    headingAccent: 'SOFICloud ERP?',
    paragraphs: [
      'SOFICloud ERP adalah sistem pengelolaan bisnis terintegrasi dari PT Inforsys Indonesia yang menghubungkan penjualan, pembelian, persediaan, gudang, produksi, proyek, hingga keuangan dan akuntansi dalam satu platform. Data antarbagian saling terhubung, sehingga transaksi dapat ditelusuri sejak pesanan pelanggan diterima hingga pembayaran tercatat dalam laporan keuangan.',
      'Dengan SOFICloud ERP, perusahaan dapat menata proses kerja, mengendalikan biaya, serta memantau stok, progres pesanan, dan kinerja usaha dengan lebih jelas. Alur persetujuan dan laporan yang terintegrasi membantu tim bekerja lebih tertib serta mendukung manajemen dalam mengambil keputusan.'
    ],
    ctaLabel: 'Jadwalkan Demo'
  },
  {
    align: 'left',
    image: 'assets/soficloud-team.webp',
    alt: 'Tim profesional Indonesia berdiskusi tentang penerapan ERP',
    eyebrow: 'SISTEM YANG DEKAT DENGAN PENGGUNANYA',
    heading: 'ERP yang kuat, dengan penerapan yang lebih sederhana.',
    paragraphs: [
      'Kami membangun SOFICloud agar perusahaan dapat menggunakan ERP dengan proses yang mudah dipahami dan biaya yang terjangkau. Kebutuhan bisnis menjadi dasar dalam menentukan modul, alur kerja, dan tahapan penerapannya.',
      'Tim kami membantu menerjemahkan pekerjaan sehari-hari ke dalam sistem yang terhubung. Dengan begitu, pengguna lebih mudah beradaptasi, transaksi tercatat lebih tertib, dan manfaat ERP dapat dirasakan dalam kegiatan operasional.'
    ]
  },
  {
    align: 'right',
    image: 'assets/soficloud-history.webp',
    alt: 'Konsultan dan pelanggan membangun kerja sama jangka panjang',
    eyebrow: 'PERJALANAN KAMI',
    heading: 'Sejak 1998, tumbuh bersama kepercayaan pelanggan.',
    paragraphs: [
      'Dikembangkan oleh PT Inforsys Indonesia yang telah berpengalaman sejak 1998, SOFICloud ERP dibangun dengan pemahaman atas kebutuhan operasional perusahaan di berbagai bidang usaha. Pengalaman implementasi ini menjadi bekal untuk menghadirkan sistem yang sesuai kebutuhan bisnis, didukung pendampingan tim dari penerapan hingga penggunaan sehari-hari.',
      'PT Inforsys Indonesia mulai mengembangkan perangkat lunak sejak 1998. Dari sistem keuangan hingga pengelolaan bisnis yang terintegrasi, perjalanan ini dibangun melalui kebutuhan nyata dan kepercayaan perusahaan yang menggunakan produk kami.',
      'Setiap implementasi memberi pemahaman baru tentang cara perusahaan bekerja. Pengalaman tersebut menjadi bekal untuk terus memperbaiki produk, memperkuat fitur, dan menghadirkan solusi yang relevan bagi pelanggan.'
    ]
  },
  {
    align: 'right',
    image: 'assets/soficloud-research.webp',
    alt: 'Tim pengembang berkolaborasi menyempurnakan perangkat lunak',
    eyebrow: 'PENGEMBANGAN BERKELANJUTAN',
    heading: 'Terus berkembang dari kebutuhan di lapangan.',
    paragraphs: [
      'Riset dan pengembangan produk berjalan seiring dengan pengalaman implementasi. Beragam kebutuhan operasional menjadi masukan untuk menyempurnakan fitur, kemudahan penggunaan, dan keterhubungan antarbagian.',
      'Kami juga mengembangkan teknologi produk agar mengikuti perubahan cara kerja perusahaan. Pilihan layanan cloud serta tampilan responsif memberikan fleksibilitas akses melalui berbagai perangkat, sesuai kebutuhan dan hak akses pengguna.'
    ]
  },
  {
    align: 'left',
    image: 'assets/soficloud-sme.webp',
    alt: 'Pemilik usaha dan supervisor meninjau operasional gudang',
    eyebrow: 'UNTUK BISNIS YANG BERTUMBUH',
    heading: 'Fokus pada kebutuhan usaha kecil dan menengah.',
    paragraphs: [
      'Perusahaan yang sedang bertumbuh membutuhkan kontrol yang lebih rapi atas penjualan, pembelian, persediaan, produksi, dan keuangan. Pada saat yang sama, investasi sistem perlu disesuaikan dengan skala usaha, kesiapan tim, dan prioritas bisnis.',
      'SOFICloud hadir untuk membantu perusahaan membangun pengelolaan yang terintegrasi dengan cakupan modul sesuai kebutuhannya. Untuk usaha manufaktur, proses produksi dan biaya dapat dikelola dalam sistem yang terhubung dengan persediaan, penjualan, dan akuntansi.'
    ]
  },
  {
    align: 'left',
    image: 'assets/soficloud-support.webp',
    alt: 'Konsultan mendampingi pengguna mempelajari sistem ERP',
    eyebrow: 'KOMITMEN KAMI',
    heading: 'Mendampingi penerapan, mendukung penggunaan sehari-hari.',
    paragraphs: [
      'Kami ingin menjadi mitra yang memahami kebutuhan IT pelanggan. Pendampingan tim membantu perusahaan menyiapkan alur kerja, mengenalkan sistem kepada pengguna, dan menjalankan ERP dalam kegiatan operasionalnya.',
      'Dengan pengembangan yang berkesinambungan dan hubungan kerja yang baik, kami berkomitmen memberikan pelayanan yang mendukung pertumbuhan perusahaan, khususnya industri kecil dan menengah di Indonesia.'
    ],
    ctaLabel: 'Diskusikan Kebutuhan Bisnis Anda'
  }
];

@Component({
  selector: 'app-about-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  template: `
    <main id="main" class="about-page">
      @for (section of sections; track section.image; let index = $index) {
        <section
          [class]="'about-row section-space about-row--' + section.align"
          [attr.id]="section.id ?? null"
          [attr.aria-labelledby]="section.isMainHeading ? 'erp-intro-title' : null"
        >
          <div class="container about-row-grid">
            <figure class="about-art">
              @if (index === 0) {
                <img
                  [ngSrc]="section.image"
                  [alt]="section.alt | t"
                  width="1536"
                  height="1024"
                  priority
                >
              } @else {
                <img
                  [ngSrc]="section.image"
                  [alt]="section.alt | t"
                  width="1536"
                  height="1024"
                >
              }
            </figure>
            <div class="about-row-copy">
              @if (section.eyebrow) {
                <p class="eyebrow">{{ section.eyebrow | t }}</p>
              }
              @if (section.isMainHeading) {
                <h1 id="erp-intro-title">
                  {{ section.heading | t }} <span>{{ section.headingAccent ?? '' | t }}</span>
                </h1>
              } @else {
                <h2>{{ section.heading | t }}</h2>
              }
              @for (paragraph of section.paragraphs; track paragraph) {
                <p>{{ paragraph | t }}</p>
              }
              @if (section.ctaLabel) {
                <a class="button button--primary" routerLink="/" fragment="kontak">
                  {{ section.ctaLabel | t }}
                </a>
              }
            </div>
          </div>
        </section>
      }
    </main>
  `
})
export class AboutPage {
  protected readonly sections = ABOUT_SECTIONS;
}
