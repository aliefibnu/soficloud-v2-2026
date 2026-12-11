import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { routes } from '../../app.routes';
import { AboutPage } from './about.page';
import { CustomersPage } from './customers.page';
import { IndustrySolutionPage } from './industry-solution.page';
import { IntegrationPage } from './integration.page';
import { WorkflowApprovalPage } from './workflow-approval.page';

describe('Company & Workflow Pages', () => {
  it('renders AboutPage sections', async () => {
    await TestBed.configureTestingModule({
      imports: [AboutPage],
      providers: [provideRouter(routes)]
    }).compileComponents();

    const fixture = TestBed.createComponent(AboutPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.about-row').length).toBe(6);
  });

  it('renders CustomersPage gallery with 54 logos', async () => {
    await TestBed.configureTestingModule({
      imports: [CustomersPage],
      providers: [provideRouter(routes)]
    }).compileComponents();

    const fixture = TestBed.createComponent(CustomersPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelectorAll('.customer-directory-grid li').length).toBe(54);
  });

  it('renders IndustrySolutionPage based on route data slug', async () => {
    await TestBed.configureTestingModule({
      imports: [IndustrySolutionPage],
      providers: [
        provideRouter(routes),
        {
          provide: ActivatedRoute,
          useValue: {
            data: of({ slug: 'jasa' }),
            snapshot: { data: { slug: 'jasa' } }
          }
        }
      ]
    }).compileComponents();

    const fixture = TestBed.createComponent(IndustrySolutionPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('h1')?.textContent).toContain('Dari Kontrak hingga Tagihan Jasa.');
  });

  it('switches IntegrationPage flow tabs', async () => {
    await TestBed.configureTestingModule({
      imports: [IntegrationPage],
      providers: [provideRouter(routes)]
    }).compileComponents();

    const fixture = TestBed.createComponent(IntegrationPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const procTab = el.querySelector('#e2e-proc-tab') as HTMLButtonElement;
    procTab.click();
    fixture.detectChanges();

    const salesPanel = el.querySelector('#e2e-sales-panel') as HTMLElement;
    const procPanel = el.querySelector('#e2e-proc-panel') as HTMLElement;
    expect(salesPanel.hidden).toBe(true);
    expect(procPanel.hidden).toBe(false);
  });

  it('switches WorkflowApprovalPage explorer tabs', async () => {
    await TestBed.configureTestingModule({
      imports: [WorkflowApprovalPage],
      providers: [provideRouter(routes)]
    }).compileComponents();

    const fixture = TestBed.createComponent(WorkflowApprovalPage);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;

    const historyTab = el.querySelector('#wf-tab-history') as HTMLButtonElement;
    historyTab.click();
    fixture.detectChanges();

    const accessPanel = el.querySelector('#wf-panel-access') as HTMLElement;
    const historyPanel = el.querySelector('#wf-panel-history') as HTMLElement;
    expect(accessPanel.hidden).toBe(true);
    expect(historyPanel.hidden).toBe(false);
  });
});
