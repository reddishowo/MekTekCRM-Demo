# MekTek-CRM

MekTek-CRM is a clickable portfolio demo for the MekTek service workflow. It
can run and deploy without a database or external services when demo mode is
enabled.

## Demo Mode

Demo mode is enabled by default when `DATABASE_URL` is not set. You can make it
explicit with:

```bash
MEKTEK_CRM_DEMO_MODE=true
MEKTEK_CRM_DISABLE_AUTH=true
DISABLE_EXTERNAL_APIS=true
NEXT_PUBLIC_APP_NAME="MekTek-CRM"
```

In demo mode:

- Dashboard, orders, customers, technicians, and catalog items use built-in fixtures.
- Create/update/delete actions validate input and return success, but do not persist.
- WhatsApp status is mocked and does not start a browser session.
- Invoice and receipt buttons still render from demo service-order data.

## Development

```bash
pnpm install
pnpm dev
```

Open `http://localhost:3000/en/customer` for the public entry or
`http://localhost:3000/en/mektek/dashboard` for the staff workspace.

## Portfolio Deployment

For Vercel or another portfolio host, no database is required. Set
`MEKTEK_CRM_DEMO_MODE=true`, `MEKTEK_CRM_DISABLE_AUTH=true`, and
`NEXT_PUBLIC_APP_URL` to the deployed URL.

## Verification

```bash
pnpm exec prisma validate
pnpm exec tsc --noEmit
pnpm test -- --runTestsByPath __tests__/mektek/permissions.test.ts __tests__/mektek/items.test.ts __tests__/mektek/loyalty.test.ts __tests__/mektek/public-status.test.ts __tests__/mektek/dashboard.test.ts
```
