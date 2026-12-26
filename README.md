# SafeSpend

**Proactive Expense Tracker with Budget Threshold Alerts (BDT ৳)**

**Live Demo:** [https://safespend-three.vercel.app](https://safespend-three.vercel.app)

SafeSpend is a full-stack personal finance web application developed for the **Software Engineering Laboratory (Course Code: 06133230)** at Eastern University. It helps users track daily expenses, plan smart income-based budgets, receive proactive 80% and 100% threshold alerts, forecast monthly spending, and export clean PDF reports.

---

## Core Features

- **User Authentication & Protected Routes:** Registration, login, logout, and session-guarded app routes (`/dashboard`, `/expenses`, `/budgets`, `/reports`) powered by Supabase Auth and Next.js middleware.
- **Expense Management (CRUD + Search & Filter):** Add, edit, and delete daily expenses in BDT (৳), plus search by title and filter by category.
- **Category-Based Budgets & Threshold Alerts:** Manage monthly limits across 5 categories (`Food`, `Transport`, `Shopping`, `Bills`, `Entertainment`) with automatic **80% Warning (amber)** and **100%+ Exceeded (red)** alerts.
- **Smart Income-Based Budget Generator:** Enter your monthly income to generate personalized category budgets using a **Hybrid Tiered + Historical Blend** algorithm (`< ৳25k`: 10% savings, `৳25k–৳75k`: 20% savings, `> ৳75k`: 30% savings; optional `70% tier + 30% past spending` blend), with 1-click **Apply All Budgets**.
- **Analytics Dashboard & Spending Prediction:** Month-scoped KPI cards, monthly bar chart (`Dec '26`), category donut chart, budget overview bars, and linear end-of-month spending projection.
- **Budget Guardian Alert Center:** Review active 80%/100% budget alerts and mark them as read *(stored in `localStorage` for instant feedback; database-backed `budget_alerts` table planned for v2)*.
- **Monthly Print-to-PDF Reports:** Select any month on `/reports` to view summaries, category breakdowns, and export a clean PDF via browser print (`@media print`).

---

## Tech Stack

| Layer | Technology |
| :--- | :--- |
| **Framework** | Next.js `16.5.0` (App Router, Turbopack) |
| **UI & Styling** | React `19.3.1`, TypeScript `5`, Tailwind CSS `4.3.3` |
| **Charts** | Recharts `3.11.3` |
| **Backend & Database** | Supabase Auth + PostgreSQL with Row Level Security (RLS) |
| **Reports** | Browser Print to PDF (`window.print()` + `@media print`) |
| **Version Control** | Git & GitHub (Feature Branch + Pull Request workflow) |

---

## Repository Structure

```text
SafeSpend/
├── .gitignore
├── README.md
├── database/
│   └── supabase-schema.sql              # PostgreSQL tables & RLS policies
├── docs/
│   ├── setup-notes.md                   # Initial Next.js setup notes
│   ├── meetings/
│   │   └── Meeting_12-5-2026.txt        # Tech stack decision notes
│   ├── presentation/
│   │   └── README.md                    # Drop final slides (.pdf/.pptx) here
│   ├── proposal/
│   │   └── Project_Proposal_SEL_FALL_2026.pdf
│   └── qa/
│       ├── auth-test-cases.md
│       ├── budget-test-cases.md
│       ├── dashboard-test-cases.md
│       ├── expense-test-cases.md
│       ├── manual-qa-report.md
│       └── monthly-report-test-cases.md
└── app/                                 # Next.js application root
    ├── package.json
    ├── next.config.ts
    ├── tsconfig.json
    ├── eslint.config.mjs
    └── src/
        ├── middleware.ts                # Auth protection for app routes
        ├── context/
        │   └── DemoDataContext.tsx      # Shared live Supabase data provider
        ├── lib/
        │   ├── smartBudget.ts           # Tiered + adaptive budget algorithm
        │   └── supabase/                # client.ts, auth.ts, expenses.ts, budgets.ts
        └── app/
            ├── page.tsx                 # Landing page
            ├── login/page.tsx
            ├── signup/page.tsx
            └── (app)/                   # Authenticated app shell (sidebar + mobile bottom tabs)
                ├── layout.tsx
                ├── dashboard/page.tsx
                ├── expenses/page.tsx
                ├── budgets/page.tsx
                └── reports/page.tsx
```

---

## Local Setup

1. **Create Supabase tables & RLS policies**
   - Open your Supabase Dashboard → **SQL Editor**.
   - Run [database/supabase-schema.sql](database/supabase-schema.sql).
2. **Configure environment variables**
   - Create `app/.env.local` with:
     ```env
     NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
     NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
     ```
3. **Install dependencies and run**
   ```bash
   cd app
   npm install
   npm run dev
   ```
4. **Verify production build**
   ```bash
   cd app
   npm run build
   ```

---

## Documentation & QA Links

- **Project Proposal:** [docs/proposal/Project_Proposal_SEL_FALL_2026.pdf](docs/proposal/Project_Proposal_SEL_FALL_2026.pdf)
- **Presentation Slides:** [docs/presentation/SafeSpend-Final-Presentation.pptx](docs/presentation/SafeSpend-Final-Presentation.pptx) ([docs/presentation/](docs/presentation/))
- **Meeting Notes:** [docs/meetings/Meeting_12-5-2026.txt](docs/meetings/Meeting_12-5-2026.txt)
- **Manual QA Report:** [docs/qa/manual-qa-report.md](docs/qa/manual-qa-report.md)
- **Test Case Docs:** [Auth](docs/qa/auth-test-cases.md) · [Expenses](docs/qa/expense-test-cases.md) · [Budgets](docs/qa/budget-test-cases.md) · [Dashboard](docs/qa/dashboard-test-cases.md) · [Monthly Report](docs/qa/monthly-report-test-cases.md)
- **Database Schema:** [database/supabase-schema.sql](database/supabase-schema.sql)

---

## Team Roles

| Member | ID | Role | Responsibilities |
| :--- | :--- | :--- | :--- |
| **Md. Arafat Hossain Faisal** | `241400060` | Backend & Database Lead | Supabase schema & RLS, Auth, CRUD helpers, Smart Budget algorithm, integration |
| **Uma Akter Habiba** | `241400057` | Frontend & Dashboard Lead | Responsive UI, Expense/Budget pages, Dashboard charts, Report layout |
| **Tasnim Akter** | `231400025` | Reporting, Analytics & QA Lead | Test cases, Manual QA report, Documentation, Automated QA suite (`PR #25`) |
