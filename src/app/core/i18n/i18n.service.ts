import { isPlatformBrowser } from '@angular/common';
import { computed, DOCUMENT, inject, PLATFORM_ID, Service, signal } from '@angular/core';

export type SupportedLanguage = 'id' | 'en' | 'ja' | 'zh-Hans' | 'ar';

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  shortLabel: string;
  flag: string;
}

export const SUPPORTED_LANGUAGES: readonly LanguageOption[] = [
  { code: 'id', label: 'Indonesia', shortLabel: 'ID', flag: 'assets/flags/id.svg' },
  { code: 'en', label: 'English', shortLabel: 'EN', flag: 'assets/flags/en.svg' },
  { code: 'ja', label: '日本語', shortLabel: 'JA', flag: 'assets/flags/ja.svg' },
  { code: 'zh-Hans', label: '简体中文', shortLabel: '中文', flag: 'assets/flags/zh.svg' },
  { code: 'ar', label: 'العربية', shortLabel: 'ع', flag: 'assets/flags/ar.svg' }
];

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
      void this.setLanguage(initial, false);
    }
  }

  translate(key: string): string {
    const lang = this.language();
    if (lang === 'id') {
      return key;
    }
    const dict = this.dictionarySignal();
    const normalized = key.trim().replace(/\s+/g, ' ');
    return Object.hasOwn(dict, normalized) ? dict[normalized] : key;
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

  private normalizeLanguage(value: string): SupportedLanguage {
    return SUPPORTED_LANGUAGES.some((item) => item.code === value)
      ? (value as SupportedLanguage)
      : 'id';
  }
}
