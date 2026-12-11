import { NgOptimizedImage } from '@angular/common';
import { Component, ElementRef, inject, signal, viewChildren } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '../../core/i18n/translate.pipe';

type WfaTabKey = 'access' | 'status' | 'history' | 'notification';

interface WorkflowCapability {
  number: string;
  icon: string;
  title: string;
  description: string;
}

interface ExplorerTab {
  key: WfaTabKey;
  number: string;
  label: string;
}

const WORKFLOW_CAPABILITIES: readonly WorkflowCapability[] = [
  {
    number: '01',
    icon: 'assets/finance-icons/general-ledger-flat.webp',
    title: 'Hak Akses Sesuai Peran',
    description:
      'Atur akses berdasarkan Access Group, kategori, dan item. Bedakan hak membaca, menambah, mengubah, menghapus, mencetak, dan mengekspor sesuai kewenangan pengguna.'
  },
  {
    number: '02',
    icon: 'assets/finance-icons/payment-budget-flat.webp',
    title: 'Kontrol Status dan Batas Nominal',
    description:
      'Tentukan izin perubahan status transaksi dan rentang nilai Amount From sampai Amount To sesuai kebutuhan pengendalian perusahaan.'
  },
  {
    number: '03',
    icon: 'assets/finance-icons/expense-claim-flat.webp',
    title: 'Approval Berjenjang',
    description:
      'Susun urutan persetujuan berdasarkan level dan pengguna yang ditetapkan. Dokumen mengikuti jalur approval yang telah dikonfigurasi.'
  },
  {
    number: '04',
    icon: 'assets/finance-icons/account-payable-flat.webp',
    title: 'Pelacakan Status Approval',
    description:
      'Lihat pihak yang sudah menyetujui, pihak yang sedang menunggu tindakan, dan approver berikutnya agar posisi dokumen jelas.'
  },
  {
    number: '05',
    icon: 'assets/finance-icons/account-receivable-flat.webp',
    title: 'Riwayat Persetujuan',
    description:
      'Telusuri pemberi persetujuan, waktu, status, dan catatan keputusan dalam Approval History untuk pemeriksaan dan tindak lanjut transaksi.'
  },
  {
    number: '06',
    icon: 'assets/finance-icons/accounting-automation-flat.webp',
    title: 'Notifikasi Email dan WhatsApp',
    description:
      'Sampaikan pemberitahuan approval dan perubahan status kepada pihak terkait. Template pesan serta pengiriman otomatis mengikuti pengaturan.'
  }
];

const EXPLORER_TABS: readonly ExplorerTab[] = [
  { key: 'access', number: '01', label: 'Kewenangan' },
  { key: 'status', number: '02', label: 'Status Approval' },
  { key: 'history', number: '03', label: 'Riwayat' },
  { key: 'notification', number: '04', label: 'Notifikasi' }
];

@Component({
  selector: 'app-workflow-approval-page',
  imports: [RouterLink, NgOptimizedImage, TranslatePipe],
  templateUrl: './workflow-approval.page.html'
})
export class WorkflowApprovalPage {
  private readonly router = inject(Router);
  private readonly tabButtons = viewChildren<ElementRef<HTMLButtonElement>>('wfaTabButton');

  protected readonly capabilities = WORKFLOW_CAPABILITIES;
  protected readonly explorerTabs = EXPLORER_TABS;
  protected readonly activeTab = signal<WfaTabKey>('access');

  protected selectTab(key: WfaTabKey): void {
    this.activeTab.set(key);
  }

  protected openDemoTab(key: WfaTabKey): void {
    this.activeTab.set(key);
    void this.router.navigate([], { fragment: 'wfa-demo' });
    const index = this.explorerTabs.findIndex((tab) => tab.key === key);
    if (index >= 0) {
      this.tabButtons()[index]?.nativeElement.focus({ preventScroll: true });
    }
  }

  protected onTabKeydown(event: KeyboardEvent, index: number): void {
    const total = this.explorerTabs.length;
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
    const target = this.explorerTabs[nextIndex];
    if (target) {
      this.activeTab.set(target.key);
      this.tabButtons()[nextIndex]?.nativeElement.focus();
    }
  }
}
