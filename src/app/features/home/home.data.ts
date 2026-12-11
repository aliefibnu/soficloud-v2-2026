export type IndustryKey =
  | 'manufacturing'
  | 'construction'
  | 'trading'
  | 'services'
  | 'customization';

export interface IndustrySlide {
  key: IndustryKey;
  selectLabel: string;
  eyebrow: string;
  title: string;
  description: string;
  route: string;
  image: string;
  imageClass: string;
  alt: string;
  width: number;
  height: number;
}

export interface CapabilityCard {
  id?: string;
  toneClass: string;
  title: string;
  route: string;
  fragment?: string;
  ariaLabel: string;
  iconKey:
    | 'financial'
    | 'sales'
    | 'procurement'
    | 'inventory'
    | 'production'
    | 'project'
    | 'controls'
    | 'analytics'
    | 'security';
}

export interface ReasonItem {
  id: string;
  toneClass: string;
  title: string;
  paragraphs: readonly string[];
  iconKey:
    | '1998'
    | 'proven'
    | 'modern'
    | 'flexible'
    | 'usable'
    | 'modules'
    | 'support'
    | 'reliable'
    | 'data';
}

export interface CustomerReelLogo {
  size: number;
  src: string;
  alt: string;
  width: number;
  height: number;
  isSanipak?: boolean;
}

export interface PricingBenefit {
  label: string;
  value: string;
}

export const INDUSTRY_SLIDES: readonly IndustrySlide[] = [
  {
    key: 'manufacturing',
    selectLabel: 'Manufacturing',
    eyebrow: 'SOFICloud ERP for Manufacturing',
    title: 'Dari Rencana Produksi hingga Biaya Aktual.',
    description:
      'Hubungkan kebutuhan material, jadwal produksi, hasil shop floor, dan biaya per Manufacturing Order.',
    route: '/manufacturing',
    image: 'assets/industry-hero/manufacturing-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--manufacturing',
    alt: 'Lini produksi film plastik dengan mesin penggulung dan konveyor.',
    width: 1672,
    height: 941
  },
  {
    key: 'construction',
    selectLabel: 'Construction',
    eyebrow: 'SOFICloud ERP for Construction',
    title: 'Pantau Progres, Kendalikan Biaya Proyek.',
    description:
      'Untuk proyek galangan kapal dan konstruksi, ikuti anggaran, pengadaan, realisasi pekerjaan, dan tagihan termin dalam satu alur.',
    route: '/construction',
    image: 'assets/industry-hero/construction-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--construction',
    alt: 'Kapal besar di dok kering dengan crane kuning di sampingnya.',
    width: 1122,
    height: 1402
  },
  {
    key: 'trading',
    selectLabel: 'Trading',
    eyebrow: 'SOFICloud ERP for Trading',
    title: 'Stok Terpantau, Pesanan Siap Dipenuhi.',
    description: 'Hubungkan Sales Order dengan stok antargudang, pengiriman, dan invoice.',
    route: '/solusi-trading',
    image: 'assets/industry-hero/trading-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--trading',
    alt: 'Forklift dan pekerja di lorong gudang dengan rak bertingkat.',
    width: 1672,
    height: 941
  },
  {
    key: 'services',
    selectLabel: 'Services',
    eyebrow: 'SOFICloud ERP for Services',
    title: 'Dari Kontrak hingga Tagihan Jasa.',
    description: 'Kelola pekerjaan, approval, dan penagihan sambil memantau margin per proyek jasa.',
    route: '/solusi-jasa',
    image: 'assets/industry-hero/services-handover.webp',
    imageClass: 'industry-feature-image industry-feature-image--services',
    alt: 'Klien dan project lead meninjau hasil pekerjaan jasa di tablet saat serah terima.',
    width: 1672,
    height: 941
  },
  {
    key: 'customization',
    selectLabel: 'Kustomisasi',
    eyebrow: 'SOFICloud ERP Ready for Customization',
    title: 'ERP yang Mengikuti Cara Kerja Anda.',
    description:
      'Sesuaikan alur persetujuan, dokumen, dan laporan dengan kebutuhan operasional perusahaan.',
    route: '/solusi-kustomisasi',
    image: 'assets/industry-hero/customization-feature.webp',
    imageClass: 'industry-feature-image industry-feature-image--customization',
    alt: 'Tim mendiskusikan alur proyek kustomisasi SOFICloud ERP di ruang rapat.',
    width: 1254,
    height: 1254
  }
];

export const CAPABILITY_CARDS: readonly CapabilityCard[] = [
  {
    toneClass: 'tone-blue',
    title: 'Financial Management & Accounting',
    route: '/financial-management',
    ariaLabel: 'Pelajari Selengkapnya tentang Financial Management & Accounting',
    iconKey: 'financial'
  },
  {
    toneClass: 'tone-green',
    title: 'Sales & Order Management',
    route: '/sales-management',
    ariaLabel: 'Pelajari Selengkapnya tentang Sales & Order Management',
    iconKey: 'sales'
  },
  {
    toneClass: 'tone-gold',
    title: 'Procurement & Vendor Management',
    route: '/procurement-management',
    ariaLabel: 'Pelajari Selengkapnya tentang Procurement & Vendor Management',
    iconKey: 'procurement'
  },
  {
    toneClass: 'tone-violet',
    title: 'Inventory & Warehouse Management',
    route: '/inventory-management',
    ariaLabel: 'Pelajari Selengkapnya tentang Inventory & Warehouse Management',
    iconKey: 'inventory'
  },
  {
    toneClass: 'tone-cyan',
    title: 'Manufacturing & Production Control',
    route: '/production-control',
    ariaLabel: 'Pelajari Selengkapnya tentang Manufacturing & Production Control',
    iconKey: 'production'
  },
  {
    toneClass: 'tone-red',
    title: 'Project & Cost Management',
    route: '/project-cost-management',
    ariaLabel: 'Pelajari Selengkapnya tentang Project & Cost Management',
    iconKey: 'project'
  },
  {
    id: 'feature-workflow',
    toneClass: 'tone-mint',
    title: 'Transaction Controls',
    route: '/transaction-controls',
    ariaLabel: 'Pelajari Selengkapnya tentang Transaction Controls',
    iconKey: 'controls'
  },
  {
    id: 'feature-analytics',
    toneClass: 'tone-indigo',
    title: 'Business Analytics & Reporting',
    route: '/',
    fragment: 'kontak',
    ariaLabel: 'Pelajari Selengkapnya tentang Business Analytics & Reporting',
    iconKey: 'analytics'
  },
  {
    id: 'feature-security',
    toneClass: 'tone-slate',
    title: 'Security, Cloud & Auditability',
    route: '/',
    fragment: 'kontak',
    ariaLabel: 'Pelajari Selengkapnya tentang Security, Cloud & Auditability',
    iconKey: 'security'
  }
];

export const REASON_ITEMS: readonly ReasonItem[] = [
  {
    id: 'since-1998',
    toneClass: 'reason-blue',
    title: 'Dikembangkan dan Disempurnakan Sejak 1998',
    iconKey: '1998',
    paragraphs: [
      'SOFICloud dikembangkan sejak 1998. Pengalaman dari berbagai implementasi membantu tim memahami kebutuhan yang baru terlihat ketika ERP dipakai setiap hari, mulai dari transaksi dengan pengecualian sampai proses tutup buku. Masukan itu menjadi bahan untuk menyempurnakan sistem dari waktu ke waktu.',
      'Contohnya, saat tim menelusuri selisih persediaan, mereka perlu melihat transaksi penerimaan, pengeluaran, dan penyesuaian yang membentuk saldo. Kebutuhan seperti ini ikut membentuk cara transaksi, laporan, dan riwayat dokumen disusun di SOFICloud.'
    ]
  },
  {
    id: 'proven',
    toneClass: 'reason-mint',
    title: 'Teruji dalam Berbagai Implementasi',
    iconKey: 'proven',
    paragraphs: [
      'Setiap perusahaan punya alur kerja yang berbeda. Pengalaman implementasi di berbagai industri memberi tim SOFICloud gambaran tentang apa yang perlu dipetakan sejak awal, seperti jenis transaksi, siapa yang menyetujui dokumen, dan kapan data dibutuhkan oleh bagian lain.',
      'Dalam proyek manufaktur, pengujian bisa dimulai dari kebutuhan bahan hingga barang jadi. Di perusahaan distribusi, fokusnya bisa bergeser ke ketersediaan stok, pengiriman, dan invoice. UAT memakai skenario kerja sehari-hari agar pengguna dapat memeriksa alurnya sebelum go-live.'
    ]
  },
  {
    id: 'modern',
    toneClass: 'reason-cyan',
    title: 'Modern, Responsif, dan Nyaman Digunakan',
    iconKey: 'modern',
    paragraphs: [
      'Antarmuka SOFICloud membantu pengguna menemukan informasi yang mereka perlukan saat bekerja. Ringkasan status memudahkan pengguna memulai dari hal yang perlu ditindaklanjuti, lalu membuka dokumen atau laporan terkait untuk melihat detailnya.',
      'Contohnya, tim Sales bisa memeriksa pesanan yang menunggu konfirmasi dari dashboard sebelum membuka Sales Order terkait. Struktur yang konsisten antara ringkasan dan detail membantu tim tetap fokus pada pekerjaan saat berpindah dari satu modul ke modul lain.'
    ]
  },
  {
    id: 'flexible',
    toneClass: 'reason-violet',
    title: 'Fleksibel Mengikuti Proses Bisnis',
    iconKey: 'flexible',
    paragraphs: [
      'Aturan bisnis bisa berbeda meski jenis transaksinya sama. SOFICloud dapat dikonfigurasi mengikuti pembagian peran, batas kewenangan, dan tahapan persetujuan yang berlaku di perusahaan. Tim implementasi memetakan aturan itu dengan pengguna sebelum konfigurasi diuji.',
      'Misalnya, Purchase Order rutin diproses oleh pejabat yang berwenang. Jika nilai PO melewati batas yang ditentukan perusahaan, dokumen perlu ditinjau oleh pemberi persetujuan berikutnya. Purchasing bisa melihat statusnya dan tahu siapa yang perlu menindaklanjuti.'
    ]
  },
  {
    id: 'usable',
    toneClass: 'reason-peach',
    title: 'Lebih Mudah Dipahami Pengguna',
    iconKey: 'usable',
    paragraphs: [
      'Pengenalan ERP lebih mudah ketika pengguna berlatih dengan dokumen dan alur yang sudah mereka kenal. Susunan menu SOFICloud membantu setiap bagian menemukan pekerjaan yang sesuai dengan perannya, mulai dari membuat transaksi sampai memeriksa statusnya.',
      'Saat pelatihan, petugas gudang bisa mulai dari contoh Purchase Order yang masuk, membuat Goods Receipt Note, lalu memeriksa perubahan stok. Dengan satu skenario utuh, pengguna memahami kapan pekerjaannya selesai dan data apa yang diteruskan ke bagian berikutnya.'
    ]
  },
  {
    id: 'modules',
    toneClass: 'reason-gold',
    title: 'Modul Lengkap dalam Satu Sistem',
    iconKey: 'modules',
    paragraphs: [
      'SOFICloud menghubungkan Sales, Procurement, Inventory, Manufacturing, Project, dan Finance. Dokumen yang dibuat di satu tahap bisa menjadi rujukan pada tahap berikutnya. Setiap tim dapat mengikuti status proses dari modulnya dan menelusuri dokumen yang terkait.',
      'Sebagai contoh, Purchase Order menjadi rujukan saat gudang mencatat penerimaan barang. Finance kemudian dapat merujuk dokumen pembelian dan penerimaan saat meninjau Supplier Invoice. Hubungan ini memudahkan penelusuran ketika jumlah atau nilai transaksi perlu diperiksa.'
    ]
  },
  {
    id: 'support',
    toneClass: 'reason-rose',
    title: 'Dukungan Purna Jual Berkelanjutan',
    iconKey: 'support',
    paragraphs: [
      'Setelah go-live, pengguna mulai menghadapi transaksi dan pengecualian yang tidak selalu muncul saat UAT. Dukungan purna jual membantu mereka memilah pertanyaan penggunaan, kendala data, dan kebutuhan penyesuaian agar masalah ditangani oleh pihak yang tepat.',
      'Misalnya, ketika tim menemukan selisih pada laporan, pembahasan dapat dimulai dari periode laporan dan dokumen yang membentuk angkanya. Hasil penelusuran membantu menentukan apakah pengguna perlu memperbaiki input, melakukan koreksi sesuai prosedur, atau meminta peninjauan konfigurasi.'
    ]
  },
  {
    id: 'reliable',
    toneClass: 'reason-slate',
    title: 'Andal, Aman, dan Dapat Diandalkan',
    iconKey: 'reliable',
    paragraphs: [
      'SOFICloud menyediakan kontrol akses berbasis peran, riwayat transaksi, dan backup terjadwal untuk membantu perusahaan menjaga data operasional. Pembagian akses membuat pengguna bekerja sesuai kewenangannya, sementara riwayat perubahan membantu tim memeriksa tindakan yang memengaruhi dokumen.',
      'Dalam proses closing, misalnya, tim Finance dapat membatasi perubahan pada periode yang sudah dikunci. Jika koreksi diperlukan, pengguna yang berwenang dapat menelusuri dokumen dan mengikuti prosedur koreksi yang ditetapkan perusahaan. Riwayatnya tetap bisa ditinjau saat pemeriksaan.'
    ]
  },
  {
    id: 'data',
    toneClass: 'reason-green',
    title: 'Mendukung Keputusan Berbasis Data',
    iconKey: 'data',
    paragraphs: [
      'Dashboard SOFICloud membantu manajemen membaca indikator yang berasal dari transaksi harian. Dengan melihat angka dan detailnya bersama, tim bisa membedakan perubahan yang perlu ditindaklanjuti dari variasi yang biasa terjadi dalam operasional.',
      'Misalnya, manajemen melihat piutang jatuh tempo meningkat saat penjualan juga bertumbuh. Tim Finance dapat meninjau daftar invoice, sementara Sales melihat pesanan dan pengiriman yang masih terbuka. Dari situ, keduanya bisa menentukan pelanggan mana yang perlu segera ditindaklanjuti.'
    ]
  }
];

export const CUSTOMER_REEL_ROWS: readonly (readonly CustomerReelLogo[])[] = [
  [
    { size: 188, src: 'assets/customer-reel/madeira.webp', alt: 'Madeira', width: 234, height: 76 },
    {
      size: 109,
      src: 'assets/customer-reel/kfi.webp',
      alt: 'PT Katsuyama Finetech Indonesia',
      width: 157,
      height: 99
    },
    {
      size: 154,
      src: 'assets/customer-reel/sanipak-blue.webp',
      alt: 'PT Sanipak Indonesia',
      width: 400,
      height: 170,
      isSanipak: true
    },
    {
      size: 127,
      src: 'assets/customer-reel/asl-marine.webp',
      alt: 'ASL Marine',
      width: 192,
      height: 100
    },
    { size: 68, src: 'assets/customer-reel/sjl.webp', alt: 'SJL', width: 122, height: 109 },
    {
      size: 64,
      src: 'assets/customer-reel/takamori.webp',
      alt: 'Takamori',
      width: 111,
      height: 111
    }
  ],
  [
    {
      size: 113,
      src: 'assets/customer-reel/rajawali-sakti.webp',
      alt: 'Rajawali Sakti Utama',
      width: 186,
      height: 114
    },
    { size: 110, src: 'assets/customer-reel/fanindo.webp', alt: 'Fanindo', width: 114, height: 67 },
    {
      size: 150,
      src: 'assets/customer-reel/cemara-intan.webp',
      alt: 'Cemara Intan Shipyard',
      width: 221,
      height: 94
    },
    {
      size: 172,
      src: 'assets/customer-reel/yeb.webp',
      alt: 'YEB PT Yoshikawa Electronics',
      width: 254,
      height: 59
    },
    {
      size: 175,
      src: 'assets/customer-reel/venturindo.webp',
      alt: 'Venturindo Jaya Batam',
      width: 254,
      height: 49
    },
    {
      size: 190,
      src: 'assets/customer-reel/sindomas-precast.webp',
      alt: 'Sindomas Precast',
      width: 230,
      height: 22
    }
  ],
  [
    {
      size: 183,
      src: 'assets/customer-reel/bukit-alam.webp',
      alt: 'PT Bukit Alam Persada',
      width: 247,
      height: 26
    },
    { size: 79, src: 'assets/customer-reel/btg.webp', alt: 'BTG', width: 114, height: 96 },
    { size: 62, src: 'assets/customer-reel/vmf.webp', alt: 'VMF', width: 102, height: 106 },
    {
      size: 101,
      src: 'assets/customer-reel/vinnex.webp',
      alt: 'Vinnex Coatiindo',
      width: 173,
      height: 111
    },
    { size: 91, src: 'assets/customer-reel/nittoh.webp', alt: 'Nittoh', width: 145, height: 107 },
    {
      size: 68,
      src: 'assets/customer-reel/world-wide-equipment.webp',
      alt: 'World Wide Equipment',
      width: 118,
      height: 115
    }
  ]
];

export const PRICING_BENEFITS: readonly PricingBenefit[] = [
  { label: 'Server Terpisah', value: 'Tersedia' },
  { label: 'Isolasi Data', value: 'Tersedia' },
  { label: 'Keamanan', value: 'Standar enterprise' },
  { label: 'Pembatasan IP', value: 'Opsional' },
  { label: 'Cadangan (Backup)', value: 'Harian, mingguan, dan redundansi geografis' },
  { label: 'Dukungan', value: 'Termasuk' },
  { label: 'Pelatihan & Pendampingan', value: 'Termasuk' },
  { label: 'Akses Subdomain', value: 'Tersedia' },
  { label: 'Pengguna', value: 'Mulai dari 5 pengguna' },
  { label: 'Kustomisasi', value: 'Tersedia' }
];
