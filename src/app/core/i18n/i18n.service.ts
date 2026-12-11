import { isPlatformBrowser } from '@angular/common';
import { computed, DOCUMENT, inject, PLATFORM_ID, Service, signal } from '@angular/core';

export type SupportedLanguage = 'id' | 'en' | 'ja' | 'zh-Hans' | 'ar';

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  shortLabel: string;
  flag: string;
  chooserAriaLabel: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  {
    code: 'id',
    label: 'Indonesia',
    shortLabel: 'ID',
    flag: 'assets/flags/id.png',
    chooserAriaLabel: 'Pilih bahasa'
  },
  {
    code: 'en',
    label: 'English',
    shortLabel: 'EN',
    flag: 'assets/flags/gb.png',
    chooserAriaLabel: 'Choose language'
  },
  {
    code: 'ja',
    label: '日本語',
    shortLabel: 'JA',
    flag: 'assets/flags/jp.png',
    chooserAriaLabel: '言語を選択'
  },
  {
    code: 'zh-Hans',
    label: '简体中文',
    shortLabel: '中文',
    flag: 'assets/flags/cn.png',
    chooserAriaLabel: '选择语言'
  },
  {
    code: 'ar',
    label: 'العربية',
    shortLabel: 'ع',
    flag: 'assets/flags/sa.png',
    chooserAriaLabel: 'اختر اللغة'
  }
];

const CHART_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];

@Service()
export class I18nService {
  private readonly platformId = inject(PLATFORM_ID);
  private readonly document = inject(DOCUMENT);
  private readonly storageKey = 'soficloud-language';
  private readonly dictionaries = new Map<SupportedLanguage, Record<string, string>>([['id', {}]]);
  private readonly dictionarySignal = signal<Record<string, string>>({});
  private switchNumber = 0;

  readonly language = signal<SupportedLanguage>('id');
  readonly dir = computed<'ltr' | 'rtl'>(() => (this.language() === 'ar' ? 'rtl' : 'ltr'));
  readonly currentOption = computed(
    () => SUPPORTED_LANGUAGES.find((item) => item.code === this.language()) ?? SUPPORTED_LANGUAGES[0]
  );
  readonly isLoading = signal(false);
  readonly errorMessage = signal<string | null>(null);

  constructor() {
    if (isPlatformBrowser(this.platformId)) {
      const urlLang = new URLSearchParams(window.location.search).get('lang');
      let savedLang: string | null = null;
      try {
        savedLang = window.localStorage.getItem(this.storageKey);
      } catch {
        savedLang = null;
      }
      const initial = this.normalizeLanguage(urlLang ?? savedLang ?? 'id');
      if (initial !== 'id') {
        void this.setLanguage(initial, false);
      }
    }
  }

  translate(original: string, isDemoMetric = false): string {
    const lang = this.language();
    if (lang === 'id' || !original) {
      return original;
    }

    const trimmed = original.trim();
    const key = trimmed.replace(/\s+/g, ' ');
    const dict = this.dictionarySignal();

    if (isDemoMetric) {
      const billions = /^Rp ([\d.]+),(\d+) M$/.exec(key);
      if (billions) {
        const amount = Number(billions[1].replaceAll('.', '') + '.' + billions[2]);
        const digits = billions[2].length;
        const formatted = new Intl.NumberFormat(lang, {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits
        }).format(amount);
        return original.replace(trimmed, () => `Rp ${formatted} ${dict['miliar'] ?? 'M'}`);
      }
    }

    const localized = this.translateKey(key, lang, dict);
    return localized === key ? original : original.replace(trimmed, () => localized);
  }

  async setLanguage(language: SupportedLanguage, persist = true): Promise<void> {
    const target = this.normalizeLanguage(language);
    const currentSwitch = ++this.switchNumber;

    if (!this.dictionaries.has(target) && isPlatformBrowser(this.platformId)) {
      this.isLoading.set(true);
      this.errorMessage.set(null);
      try {
        const response = await fetch(`/locales/${target}.json`);
        if (!response.ok) {
          throw new Error('Translation unavailable');
        }
        const data = (await response.json()) as Record<string, string>;
        this.dictionaries.set(target, data);
      } catch {
        if (currentSwitch === this.switchNumber) {
          this.errorMessage.set('Bahasa belum bisa dimuat. / Could not load language.');
          this.isLoading.set(false);
        }
        return;
      }
    }

    if (currentSwitch !== this.switchNumber) {
      return;
    }

    this.isLoading.set(false);
    this.errorMessage.set(null);
    this.language.set(target);
    this.dictionarySignal.set(this.dictionaries.get(target) ?? {});

    const root = this.document.documentElement;
    root.lang = target;
    root.dir = target === 'ar' ? 'rtl' : 'ltr';

    if (persist && isPlatformBrowser(this.platformId)) {
      const url = new URL(window.location.href);
      url.searchParams.set('lang', target);
      window.history.replaceState(window.history.state, '', url);
      try {
        window.localStorage.setItem(this.storageKey, target);
      } catch {
        return;
      }
    }
  }

  private translateKey(
    key: string,
    lang: SupportedLanguage,
    dict: Record<string, string>
  ): string {
    const dateMatch =
      /^(?:(\d{1,2}) )?(Jan|Feb|Mar|Apr|Mei|Jun|Jul|Agu|Sep|Okt|Nov|Des)(?: (20\d{2}))?$/.exec(
        key
      );
    if (dateMatch) {
      const [, day, month, year] = dateMatch;
      const format: Intl.DateTimeFormatOptions = { month: 'short', timeZone: 'UTC' };
      if (day) {
        format.day = 'numeric';
      }
      if (year) {
        format.year = 'numeric';
      }
      const value = new Date(
        Date.UTC(Number(year) || 2026, CHART_MONTHS.indexOf(month), Number(day) || 1)
      );
      return new Intl.DateTimeFormat(lang, format).format(value);
    }

    if (Object.hasOwn(dict, key)) {
      return dict[key];
    }

    const chartComparison = ' · vs Okt 2024 – Sep 2025';
    if (key.endsWith(chartComparison)) {
      const base = this.translateKey(key.slice(0, -chartComparison.length), lang, dict);
      const tail = this.translateKey('vs Okt 2024 – Sep 2025', lang, dict);
      return `${base} · ${tail}`;
    }

    const workspaceHint = '. Gulir untuk melihat analisis lainnya.';
    if (key.endsWith(workspaceHint)) {
      const base = this.translateKey(key.slice(0, -workspaceHint.length), lang, dict);
      const tail = this.translateKey(workspaceHint.slice(2), lang, dict);
      return `${base}. ${tail}`;
    }

    const chartLabel = /^(Tampilan|Tabel|Pilih periode) (.+)$/.exec(key);
    if (chartLabel && Object.hasOwn(dict, chartLabel[2])) {
      return `${dict[chartLabel[1]] ?? chartLabel[1]}: ${dict[chartLabel[2]]}`;
    }

    const chartAmount = /^((?:Rp )?[\d.,]+) (juta|miliar|dokumen)$/.exec(key);
    if (chartAmount && Object.hasOwn(dict, chartAmount[2])) {
      return `${chartAmount[1]} ${dict[chartAmount[2]]}`;
    }

    return key;
  }

  private normalizeLanguage(value: string): SupportedLanguage {
    return SUPPORTED_LANGUAGES.some((item) => item.code === value)
      ? (value as SupportedLanguage)
      : 'id';
  }
}
