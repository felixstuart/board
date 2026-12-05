# Board

Board is a multi-tenant social feed application built with Next.js, Auth0, Prisma, and PostgreSQL.
There is a strong focus on row-level security with Prisma and general Auth0-DB interaction.

**[Try the live demo](https://board-felixstuarts-projects.vercel.app)**: you get your own sandbox school, no sign-up needed.

![Board's landing page: scrolling posts, an inbox clearing itself, and the school colour picker](docs/demo.gif)

## Core Features

- Authenticated app routes with Auth0 middleware and protected pages.
- Organization-aware data isolation for posts, replies, and profiles.
- Follow graph and personalized feed ("followed posts" timeline).
- Media uploads using S3 pre-signed POST URLs.
- Organization branding support (brand color/brightness).
- Admin onboarding and settings endpoints for organization setup.
- Storybook for UI component development.

## Tech Stack

- Next.js 14 (App Router)
- React 18 + TypeScript
- Prisma ORM + PostgreSQL
- Auth0 (`@auth0/nextjs-auth0`)
- AWS S3 SDK (`@aws-sdk/client-s3`, pre-signed posts)
- Tailwind CSS
- Storybook 8

## Prerequisites

- Node.js 18+
- npm 9+ (or your package manager of choice)
- PostgreSQL database
- Auth0 tenant and application
- AWS S3 bucket (for media uploads)

## Environment Variables

Create a `.env.local` file in the project root (`board/`) and configure:

```bash
# Auth0 app
AUTH0_CLIENT_ID=
AUTH0_CLIENT_SECRET=
AUTH0_ISSUER_BASE_URL=
AUTH0_SECRET=
NEXT_PUBLIC_ROOT_DOMAIN=localhost

# Optional Auth0 Management API (used by admin onboarding)
AUTH0_MGMT_CLIENT_ID=
AUTH0_MGMT_CLIENT_SECRET=

# Database (Prisma)
POSTGRES_PRISMA_URL=
POSTGRES_URL_NON_POOLING=

# AWS S3 (media)
AWS_REGION=
AWS_BUCKET_NAME=

# App
NEXT_PUBLIC_BASE_URL=http://localhost:3000
ADMIN_SECRET=
```

Notes:

- `POSTGRES_PRISMA_URL` and `POSTGRES_URL_NON_POOLING` are required by Prisma.
- `AUTH0_MGMT_CLIENT_ID` and `AUTH0_MGMT_CLIENT_SECRET` are optional, but recommended if you use `/api/admin/onboard` to auto-provision Auth0 organizations.
- `NEXT_PUBLIC_ROOT_DOMAIN` controls the Auth0 session cookie domain in the custom auth setup.

## Local Development

1. Install dependencies:

```bash
npm install
```

2. Generate Prisma client and apply database migrations:

```bash
npx prisma generate
npx prisma migrate dev
```

3. Start the development server:

```bash
npm run dev
```

4. Open http://localhost:3000

## Available Scripts

- `npm run dev`: start local development server
- `npm run build`: production build
- `npm run start`: run built app
- `npm run lint`: run Next.js linting
- `npm run storybook`: run Storybook on port 6006
- `npm run build-storybook`: build static Storybook

## API Notes

- `POST /api/media/upload`: returns S3 pre-signed POST data for client uploads.
- `GET /api/media/fetch/[id]`: fetches media by ID.
- `POST /api/admin/onboard`: provisions organization data (and optionally Auth0 org).
- `GET/PATCH /api/admin/settings`: reads/updates org settings.

Admin routes require the `x-admin-secret` header with `ADMIN_SECRET`.

## Multi-Tenancy Model

This app scopes most data by organization (`orgId` / Auth0 `org_id`).
Prisma query extensions in `utils.ts` enforce org-aware behavior for key models.

## Storybook

Run component docs and isolated UI development with:

```bash
npm run storybook
```

Then open http://localhost:6006

## Deployment

When deploying (for example on Vercel):

- Set all required environment variables in your hosting provider.
- Ensure Auth0 callback/logout URLs match your deployment URL.
- Ensure S3 CORS and bucket permissions allow the expected upload flow.
- Run Prisma migrations against the target environment.

## Troubleshooting

- Auth errors:
	- Verify Auth0 credentials and callback URLs.
	- Confirm `NEXT_PUBLIC_ROOT_DOMAIN` and `AUTH0_SECRET` are set correctly.
- Database errors:
	- Confirm both Prisma Postgres URLs are set.
	- Re-run `npx prisma generate` and `npx prisma migrate dev`.
- Media upload errors:
	- Verify `AWS_REGION`, `AWS_BUCKET_NAME`, and bucket CORS configuration.
