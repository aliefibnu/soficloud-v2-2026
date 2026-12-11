
You are an expert in TypeScript, Angular, and scalable web application development. You write functional, maintainable, performant, and accessible code following Angular and TypeScript best practices.

## TypeScript Best Practices

- Use strict type checking
- Prefer type inference when the type is obvious
- Avoid the `any` type; use `unknown` when type is uncertain

## Angular Best Practices

- Always use standalone components over NgModules
- Must NOT set `standalone: true` inside Angular decorators. It's the default in Angular v20+.
- Do NOT set `changeDetection: ChangeDetectionStrategy.OnPush` explicitly. `OnPush` is the default in Angular v22+.
- Use signals for state management
- Implement lazy loading for feature routes
- Do NOT use the `@HostBinding` and `@HostListener` decorators. Put host bindings inside the `host` object of the `@Component` or `@Directive` decorator instead
- Use `NgOptimizedImage` for all static images.
  - `NgOptimizedImage` does not work for inline base64 images.

## Accessibility Requirements

- It MUST pass all AXE checks.
- It MUST follow all WCAG AA minimums, including focus management, color contrast, and ARIA attributes.

### Components

- Keep components small and focused on a single responsibility
- Use `input()` and `output()` functions instead of decorators
- Use `computed()` for derived state
- Prefer inline templates for small components
- Prefer Signal Forms (`@angular/forms/signals`) for new forms. They are stable in Angular v22+ and provide signal-based state, type-safe field access, and schema-based validation
- When not using Signal Forms, prefer Reactive forms instead of Template-driven ones
- Do NOT use `ngClass`, use `class` bindings instead
- Do NOT use `ngStyle`, use `style` bindings instead
- When using external templates/styles, use paths relative to the component TS file.

## State Management

- Use signals for local component state
- Use `computed()` for derived state
- Keep state transformations pure and predictable
- Do NOT use `mutate` on signals, use `update` or `set` instead

## Templates

- Keep templates simple and avoid complex logic
- Use native control flow (`@if`, `@for`, `@switch`) instead of `*ngIf`, `*ngFor`, `*ngSwitch`
- Use the async pipe to handle observables
- Do not assume globals like (`new Date()`) are available.

## Services

- Design services around a single responsibility
- Use the `providedIn: 'root'` option for singleton services
- Prefer the `@Service` decorator over `@Injectable({providedIn: 'root'})` for new singleton services (Angular v22+)
- Use the `inject()` function instead of constructor injection

## Team Collaboration & Anti-Conflict Rules

- **Do NOT implement another programmer's unbuilt responsibilities:** When working on a task/todo, if a component, service, or feature you need has not been created or completed yet and belongs to another programmer, **do NOT build or edit their files yourself** (to avoid Git merge conflicts).
- **Use placeholders instead:** Reference the existing placeholder component/contract (for example `<app-dashboard-demo />`, `<app-modal-dialog>`, `<app-tab-group>`, or a minimal local placeholder) and leave the actual implementation to the assigned owner.
- Only edit files inside your assigned scope unless explicitly instructed by the user.

### Programmers & Task Ownership

#### Alief
- **Core Infrastructure & Layout (`src/app/core/`):**
  - `I18nService` & `TranslatePipe` (`src/app/core/i18n/`) — multi-language (`id`, `en`, `ja`, `zh-Hans`, `ar` + RTL) SSR-safe
  - `HeaderComponent` & `FooterComponent` (`src/app/core/layout/`)
  - Hash-to-route redirect (`src/app/app.ts`)
- **Home, Company & Workflow Pages (`src/app/features/home/`, `src/app/features/company/`):**
  - `HomePage` (`/`) — embeds Gavin's `<app-dashboard-demo />` as a placeholder/contract
  - `AboutPage` (`/kenali-soficloud`)
  - `CustomersPage` (`/pelanggan`)
  - `IndustrySolutionPage` (`/solusi-trading`, `/solusi-jasa`, `/solusi-kustomisasi`)
  - `IntegrationPage` (`/end-to-end-integration`)
  - `WorkflowApprovalPage` (`/workflow-approval`)

#### Gavin
- **Interactive Dashboard Demo (`src/app/features/dashboard-demo/`):**
  - `DashboardDemoComponent` (`<app-dashboard-demo />`) — migration of `dashboard-demo.js` & `dashboard-demo.css`
- **Core ERP Module & Control Pages (`src/app/features/modules/`):**
  - `FinancialPage` (`/financial-management`)
  - `ProcurementPage` (`/procurement-management`)
  - `SalesPage` (`/sales-management`)
  - `InventoryPage` (`/inventory-management`)
  - `BusinessControlPage` (`/real-time-business-control`)

#### Ricky
- **Shared UI Primitives (`src/app/shared/ui/`):**
  - `ModalDialogComponent` (`<app-modal-dialog>`)
  - `TabGroupComponent` (`<app-tab-group>`)
- **Operations, Project & Control Pages (`src/app/features/operations/`):**
  - `ManufacturingPage` (`/manufacturing`)
  - `ProductionControlPage` (`/production-control`)
  - `ProjectCostPage` (`/project-cost-management`)
  - `ConstructionPage` (`/construction`)
  - `TransactionControlsPage` (`/transaction-controls`)
