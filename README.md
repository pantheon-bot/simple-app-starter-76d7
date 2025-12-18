This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Simple Notes App

A minimal notes application demonstrating:
- Next.js 16 App Router with React Server Components
- TiDB Cloud Serverless (MySQL-compatible database)
- Kysely type-safe SQL query builder
- shadcn/ui components with Tailwind CSS
- Full-stack CRUD operations

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

Create a `.env.local` file in the root directory with your TiDB Cloud connection string:

```bash
DATABASE_URL=mysql://[user]:[password]@[host]/[database]
```

### 3. Run Database Migrations

Run the migration script to create the notes table:

```bash
npm run migrate
```

This will execute all SQL files in the `migrations/` directory and create the `notes` table in your TiDB Cloud database.

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the notes app.

## Features

- **Add Notes**: Create new text notes with a simple form
- **View Notes**: All notes are displayed in reverse chronological order
- **Delete Notes**: Remove individual notes with a single click
- **Real-time Updates**: UI updates instantly after add/delete operations
- **Error Handling**: Graceful error messages for database connectivity issues

## Project Structure

```
src/
├── app/
│   ├── api/notes/          # API routes for CRUD operations
│   │   ├── route.ts        # GET (list) and POST (create)
│   │   └── [id]/route.ts   # DELETE by ID
│   ├── layout.tsx          # Root layout with fonts
│   ├── page.tsx            # Main notes app UI
│   └── globals.css         # Global styles with Tailwind
├── components/ui/          # shadcn/ui components
│   ├── button.tsx
│   ├── card.tsx
│   └── input.tsx
└── lib/
    ├── db/                 # Database layer
    │   ├── db.ts           # Kysely instance
    │   ├── index.ts        # Exports
    │   └── schema.d.ts     # TypeScript types for DB tables
    └── utils.ts            # Utility functions

migrations/                 # SQL migration files
└── 001_create_notes_table.sql

scripts/
└── migrate.ts             # Migration runner script
```

## Database Configuration

This template uses TiDB Cloud Serverless with the following stack:
- **mysql2** - MySQL client for Node.js with connection pooling
- **Kysely** - Type-safe SQL query builder with full TypeScript support
- **MysqlDialect** - Kysely's MySQL dialect for query generation

The database connection requires TLS 1.2+ for secure communication with TiDB Cloud. See `src/lib/db/db.ts` for the connection configuration.

## Learn More

To learn more about this template, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [TiDB Cloud Starter Documents](https://docs.pingcap.com/tidbcloud/) - learn about TiDB Cloud.
  - [Vector search in TiDB](https://pingcap.github.io/ai/guides/vector-search/#__tabbed_1_2)
- [Kysely](https://kysely.dev/) - the type-safe SQL query builder for TypeScript
- [mysql2](https://github.com/sidorares/node-mysql2) - MySQL client for Node.js
- [shadcn/ui](https://ui.shadcn.com/) - a popular UI library for React.
