# The Practice

Landing page with two intake forms for a talent representation platform. Built with Next.js 15, Tailwind CSS v4, Drizzle ORM, and PostgreSQL.

## Prerequisites

- Node.js 18+
- pnpm
- PostgreSQL database

## Setup

**1. Clone and install dependencies**

```bash
git clone <repo-url>
cd the-practice
pnpm install
```

**2. Configure environment**

```bash
cp .env.example .env
```

Edit `.env` and set your PostgreSQL connection string:

```
DATABASE_URL=postgres://user:password@localhost:5432/the_practice
```

**3. Generate and run database migrations**

```bash
pnpm db:generate   # generates SQL migration files in src/db/migrations/
pnpm db:migrate    # applies migrations to the database
```

**4. Start the development server**

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000).

## Verification

- Fill the IC form (Name, Email, long-form text) → submit → confirm inline confirmation replaces the form
- Fill the Company form → submit → confirm inline confirmation replaces the form
- Check the database:

```sql
SELECT * FROM applications;
SELECT * FROM intros;
```

Submissions land with `status = 'OPEN'` by default.

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Production build |
| `pnpm start` | Start production server |
| `pnpm db:generate` | Generate SQL migration files from schema |
| `pnpm db:migrate` | Apply pending migrations to database |

## Project Structure

```
app/
  layout.tsx                Root layout (DM Sans, metadata)
  page.tsx                  Landing page (server component)
  globals.css               Tailwind v4 + theme variables
  ic-form.tsx               IC intake form (client component)
  company-form.tsx          Company intake form (client component)
  actions/
    submit-application.ts   Server action: IC form
    submit-intro.ts         Server action: company form
src/
  db/
    schema.ts               Drizzle schema (applications + intros tables)
    index.ts                DB client
    migrations/             Generated SQL migrations
drizzle.config.ts
```

## Database Schema

**`applications`** — IC representation requests

| Column | Type | Notes |
|--------|------|-------|
| id | serial | Primary key |
| name | text | |
| email | text | Indexed |
| context | text | Long-form application |
| status | enum | OPEN / ACCEPTED / REJECTED (default: OPEN) |
| status_updated_at | timestamp | Null until status changes |
| created_at | timestamp | Set on insert |

**`intros`** — Company introduction requests

| Column | Type | Notes |
|--------|------|-------|
| id | serial | Primary key |
| name | text | |
| email | text | Indexed |
| company | text | Optional |
| context | text | Long-form request description |
| status | enum | OPEN / ACCEPTED / REJECTED (default: OPEN) |
| status_updated_at | timestamp | Null until status changes |
| created_at | timestamp | Set on insert |

## What's Not Included

Auth, admin panel, email notifications, analytics, deployment configuration. See TODOS.md for the roadmap.
