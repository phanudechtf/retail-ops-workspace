# Retail Ops Workspace (demo)

Internal workspace demo for a fictional fashion retail company — one system for every team (office, stores, warehouse, management). Company name: **Fashion Retail (demo)**.
เดโมระบบงานภายในองค์กรที่ทุกแผนกใช้ร่วมกัน — ข้อมูลทั้งหมดเป็นข้อมูลสมมติ

**Live demo:** https://retail-ops-workspace.vercel.app

> All data in this project is mock data. Company, stores, people, phone numbers, emails and coordinates are made up.
> There is no real authentication: the login page is a mockup that goes straight to the dashboard.

## Features

- **Org chart** — reporting structure with add / edit / remove
- **Positions** — job positions per department, with form validation (react-hook-form + zod)
- **Employees** — list, search/filter, detail view, create/edit form
- **Profile** — avatar upload with crop (react-easy-crop)
- **Work orders** — per-department work orders with a status flow, attachments and a status timeline
- **Meeting notes** — meeting records with in-browser audio recording/playback (stored in IndexedDB) and action items
- **Meeting rooms** — room list and management
- **Branch map 3D** — MapLibre map with 3D buildings, store markers, per-store ops panel and an activity scheduler with slot-conflict prevention
- **Warehouse 3D** — three.js warehouse view
- **Ops dashboard** — sales, stock, store and campaign overview with Recharts
- **Company flow** — interactive system/process flow map (React Flow)
- **Generic modules** — table views with filters, summary cards and CSV export for products, orders, customers, campaigns, stores, inventory, schedules, attendance, leave, payroll, overtime, commission, expenses, purchase requests, recruitment, onboarding, training, evaluation, OKR, documents, assets, benefits, announcements, users and more
- Notifications, profile avatar, meetings and module edits are kept in `localStorage` (browser only)

## Tech stack

- Next.js 16 (App Router), React 19, TypeScript
- Tailwind CSS 4, Radix UI primitives, lucide-react icons
- react-hook-form + zod, Recharts, react-easy-crop
- MapLibre GL (OpenFreeMap tiles), three.js, @xyflow/react
- Prisma schema for PostgreSQL (`prisma/schema.prisma`: users/roles/permissions, departments, branches, positions, employees, attendance, leave, payroll, overtime, recruitment, assets, announcements, audit log). The current demo serves mock data from `lib/mock-*.ts` through the `app/api/*` routes and does not need a database.
- Vercel Analytics

## Screenshots

![Dashboard](docs/demo-dashboard.png)

| Work orders by department | Operations dashboard |
|---|---|
| ![Work orders](docs/demo-work-orders.png) | ![Ops dashboard](docs/demo-retail.png) |

## Run locally

```bash
npm ci
npm run dev     # http://localhost:3000
```

Production build:

```bash
npm run build
npm start
```

No environment variables are required for the demo. `DATABASE_URL` is only needed if you wire up the Prisma schema.
