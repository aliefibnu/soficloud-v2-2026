import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, signal, viewChildren } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

type FlowKey = 'sales' | 'proc' | 'mfg';

interface FlowStep {
  number: string;
  title: string;
  caption: string;
}

interface FlowTabConfig {
  key: FlowKey;
  number: string;
  title: string;
  subtitle: string;
  kicker: string;
  heading: string;
  description: string;
  steps: readonly FlowStep[];
  outcomeTitle: string;
  outcomeNote: string;
}

const FLOW_TABS: readonly FlowTabConfig[] = [
  {
    key: 'sales',
    number: '01',
    title: 'Order-to-Cash',
    subtitle: 'Penjualan hingga penerimaan',
    kicker: 'SALES / INVENTORY / AR / CASH & BANK',
    heading: 'Dari pesanan pelanggan sampai kas diterima.',
    description:
      'Penawaran berubah menjadi order, dipenuhi melalui pengiriman, lalu ditagih dan diterima pembayarannya.',
    steps: [
      { number: '01', title: 'Sales Quotation', caption: 'Penawaran ke pelanggan' },
      { number: '02', title: 'Sales Order', caption: 'Pesanan terkonfirmasi' },
      { number: '03', title: 'Delivery Order', caption: 'Barang diserahkan' },
      { number: '04', title: 'Customer Invoice', caption: 'Piutang terbentuk' },
      { number: '05', title: 'Receipt', caption: 'Pembayaran diterima' }
    ],
    outcomeTitle: 'Sales pipeline · Delivery · A/R aging · Cash receipt',
    outcomeNote:
      'Dampak jurnal mengikuti transaksi yang diposting dan pengaturan akun perusahaan; Sales Quotation dan Sales Order belum otomatis menjadi pendapatan.'
  },
  {
    key: 'proc',
    number: '02',
    title: 'Procure-to-Pay',
    subtitle: 'Kebutuhan hingga pembayaran',
    kicker: 'PROCUREMENT / INVENTORY / AP / CASH & BANK',
    heading: 'Kebutuhan pembelian sampai kewajiban diselesaikan.',
    description:
      'Permintaan dan pemesanan terhubung ke penerimaan barang, tagihan pemasok, serta pembayaran.',
    steps: [
      { number: '01', title: 'Purchase Requisition', caption: 'Kebutuhan disetujui' },
      { number: '02', title: 'Purchase Order', caption: 'Pesanan ke supplier' },
      { number: '03', title: 'Goods Receipt', caption: 'Barang diterima' },
      { number: '04', title: 'Supplier Invoice', caption: 'Tagihan & AP' },
      { number: '05', title: 'Payment', caption: 'Kewajiban dibayar' }
    ],
    outcomeTitle: 'Outstanding PO · Stock movement · A/P aging · Cash disbursement',
    outcomeNote:
      'Purchase Return dan A/P Debit Note menangani koreksi sesuai kasus. Waktu pencatatan jurnal penerimaan mengikuti desain akuntansi yang digunakan.'
  },
  {
    key: 'mfg',
    number: '03',
    title: 'Plan-to-Produce',
    subtitle: 'Material hingga biaya produksi',
    kicker: 'PLANNING / PROCUREMENT / INVENTORY / MANUFACTURING',
    heading: 'Rencana produksi membawa kebutuhan material dan biaya.',
    description:
      'BOM dan routing menjadi dasar perencanaan. Ketersediaan bahan ditinjau, kekurangannya ditindaklanjuti, lalu penggunaan material dan hasil produksi dicatat.',
    steps: [
      { number: '01', title: 'BOM & Routing', caption: 'Struktur dan proses' },
      { number: '02', title: 'Planning / MRP', caption: 'Cek kebutuhan material' },
      { number: '03', title: 'Procurement', caption: 'Penuhi kekurangan' },
      { number: '04', title: 'Manufacturing Order', caption: 'Eksekusi produksi' },
      { number: '05', title: 'Costing & Variance', caption: 'Analisis biaya' }
    ],
    outcomeTitle: 'Material readiness · WIP · Production progress · Cost variance',
    outcomeNote:
      'Biaya produksi, persediaan barang jadi, dan COGS bergerak sesuai transaksi serta metode costing perusahaan; COGS berkaitan dengan barang yang dijual, bukan otomatis saat MO dibuat.'
  }
];

@Component({
  selector: 'app-integration-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  templateUrl: './integration.page.html'
})
export class IntegrationPage {
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('e2eTabButton');

  protected readonly flowTabs = FLOW_TABS;
  protected readonly activeFlow = signal<FlowKey>('sales');

  protected selectFlow(key: FlowKey): void {
    this.activeFlow.set(key);
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const total = this.flowTabs.length;
    let nextIndex = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % total;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + total) % total;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = total - 1;
    } else {
      return;
    }
    event.preventDefault();
    const target = this.flowTabs[nextIndex];
    if (target) {
      this.activeFlow.set(target.key);
      this.tabButtons()[nextIndex]?.nativeElement.focus();
    }
  }
}
