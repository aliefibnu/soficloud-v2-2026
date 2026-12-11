import { TestBed } from '@angular/core/testing';
import { I18nService } from './i18n.service';

describe('I18nService', () => {
  let service: I18nService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(I18nService);
  });

  it('defaults to id and ltr', () => {
    expect(service.language()).toBe('id');
    expect(service.dir()).toBe('ltr');
    expect(service.translate('Beranda')).toBe('Beranda');
  });

  it('switches to ar with rtl direction when dictionary loads', async () => {
    const fetchSpy = vi.spyOn(globalThis, 'fetch').mockResolvedValue(
      new Response(JSON.stringify({ Beranda: 'الرئيسية' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      })
    );

    await service.setLanguage('ar', false);

    expect(service.language()).toBe('ar');
    expect(service.dir()).toBe('rtl');
    expect(service.translate('Beranda')).toBe('الرئيسية');
    fetchSpy.mockRestore();
  });
});
