import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    title: 'SOFICloud ERP — Bisnis Terintegrasi, Lebih Mudah Dikendalikan',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage)
  },
  {
    path: 'solusi-trading',
    title: 'Trading & Distribusi — SOFICloud ERP',
    data: { slug: 'trading' },
    loadComponent: () =>
      import('./features/company/industry-solution.page').then((m) => m.IndustrySolutionPage)
  },
  {
    path: 'solusi-jasa',
    title: 'Bisnis Jasa — SOFICloud ERP',
    data: { slug: 'jasa' },
    loadComponent: () =>
      import('./features/company/industry-solution.page').then((m) => m.IndustrySolutionPage)
  },
  {
    path: 'solusi-kustomisasi',
    title: 'Kustomisasi ERP — SOFICloud',
    data: { slug: 'kustomisasi' },
    loadComponent: () =>
      import('./features/company/industry-solution.page').then((m) => m.IndustrySolutionPage)
  },
  {
    path: 'pelanggan',
    title: 'Pelanggan Inforsys — SOFICloud',
    loadComponent: () => import('./features/company/customers.page').then((m) => m.CustomersPage)
  },
  {
    path: 'kenali-soficloud',
    title: 'Kenali SOFICloud — PT Inforsys Indonesia',
    loadComponent: () => import('./features/company/about.page').then((m) => m.AboutPage)
  },
  {
    path: 'end-to-end-integration',
    title: 'End-to-End Business Integration — SOFICloud ERP',
    loadComponent: () => import('./features/company/integration.page').then((m) => m.IntegrationPage)
  },
  {
    path: 'workflow-approval',
    title: 'Workflow & Approval Terstruktur — SOFICloud ERP',
    loadComponent: () =>
      import('./features/company/workflow-approval.page').then((m) => m.WorkflowApprovalPage)
  },
  {
    path: 'financial-management',
    title: 'Financial Management & Accounting — SOFICloud ERP',
    loadComponent: () => import('./features/modules/financial.page').then((m) => m.FinancialPage)
  },
  {
    path: 'procurement-management',
    title: 'Procurement & Vendor Management — SOFICloud ERP',
    loadComponent: () => import('./features/modules/procurement.page').then((m) => m.ProcurementPage)
  },
  {
    path: 'sales-management',
    title: 'Sales & Order Management — SOFICloud ERP',
    loadComponent: () => import('./features/modules/sales.page').then((m) => m.SalesPage)
  },
  {
    path: 'inventory-management',
    title: 'Inventory & Warehouse Management — SOFICloud ERP',
    loadComponent: () => import('./features/modules/inventory.page').then((m) => m.InventoryPage)
  },
  {
    path: 'real-time-business-control',
    title: 'Pantau Kinerja Bisnis Secara Real-Time — SOFICloud ERP',
    loadComponent: () =>
      import('./features/modules/business-control.page').then((m) => m.BusinessControlPage)
  },
  {
    path: 'manufacturing',
    title: 'Manufacturing — SOFICloud ERP',
    loadComponent: () =>
      import('./features/operations/manufacturing.page').then((m) => m.ManufacturingPage)
  },
  {
    path: 'production-control',
    title: 'Manufacturing & Production Control — SOFICloud ERP',
    loadComponent: () =>
      import('./features/operations/production-control.page').then((m) => m.ProductionControlPage)
  },
  {
    path: 'project-cost-management',
    title: 'Project & Cost Management — SOFICloud ERP',
    loadComponent: () =>
      import('./features/operations/project-cost.page').then((m) => m.ProjectCostPage)
  },
  {
    path: 'construction',
    title: 'Construction & Project — SOFICloud ERP',
    loadComponent: () =>
      import('./features/operations/construction.page').then((m) => m.ConstructionPage)
  },
  {
    path: 'transaction-controls',
    title: 'Transaction Controls — SOFICloud ERP',
    loadComponent: () =>
      import('./features/operations/transaction-controls.page').then((m) => m.TransactionControlsPage)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
