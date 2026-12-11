import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { routes } from '../../app.routes';
import { HomePage } from './home.page';

describe('HomePage', () => {
  beforeEach(async () => {
    if (typeof HTMLDialogElement !== 'undefined') {
      HTMLDialogElement.prototype.showModal = function showModal(this: HTMLDialogElement) {
        this.setAttribute('open', '');
      };
      HTMLDialogElement.prototype.close = function close(this: HTMLDialogElement) {
        this.removeAttribute('open');
      };
    }

    await TestBed.configureTestingModule({
      imports: [HomePage],
      providers: [provideRouter(routes)]
    }).compileComponents();
  });

  it('renders embedded dashboard demo placeholder and switches industry panels', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    expect(el.querySelector('app-dashboard-demo')).toBeTruthy();

    const mfgPanel = el.querySelector('[data-first-industry-panel="manufacturing"]') as HTMLElement;
    const constPanel = el.querySelector('[data-first-industry-panel="construction"]') as HTMLElement;
    expect(mfgPanel.hidden).toBe(false);
    expect(constPanel.hidden).toBe(true);

    const nextBtn = el.querySelector('[data-industry-step="1"]') as HTMLButtonElement;
    nextBtn.click();
    fixture.detectChanges();

    expect(mfgPanel.hidden).toBe(true);
    expect(constPanel.hidden).toBe(false);
  });

  it('switches feature tabs and opens why dialog', async () => {
    const fixture = TestBed.createComponent(HomePage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const tab2 = el.querySelector('#feature-tab-2') as HTMLButtonElement;
    tab2.click();
    fixture.detectChanges();

    const panel1 = el.querySelector('#feature-panel-1') as HTMLElement;
    const panel2 = el.querySelector('#feature-panel-2') as HTMLElement;
    expect(panel1.hidden).toBe(true);
    expect(panel2.hidden).toBe(false);

    const firstReason = el.querySelector('.reason-trigger') as HTMLButtonElement;
    firstReason.click();
    fixture.detectChanges();

    const dialogTitle = el.querySelector('#why-dialog-title');
    expect(dialogTitle?.textContent).toContain('Dikembangkan dan Disempurnakan Sejak 1998');
  });
});
