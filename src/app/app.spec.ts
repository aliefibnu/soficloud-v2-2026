import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render header and footer and toggle mega menu', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('app-header')).toBeTruthy();
    expect(compiled.querySelector('app-footer')).toBeTruthy();

    const featuresTrigger = compiled.querySelector('[aria-controls="header-features"]') as HTMLButtonElement;
    const featuresPanel = compiled.querySelector('#header-features') as HTMLElement;
    expect(featuresPanel.hidden).toBe(true);

    featuresTrigger.click();
    fixture.detectChanges();
    expect(featuresPanel.hidden).toBe(false);
    expect(featuresTrigger.getAttribute('aria-expanded')).toBe('true');
  });
});
