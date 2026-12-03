# Symposium ReactJs Project

## Dependency Baseline

React 19.3.1, Vite 8.4.1 and the react-admin-base 0.10 ecosystem are used.
Router stays on 7.18.7 and react-intl on 10.2.2 to match Tabler's peer ranges.
TypeScript stays on 6.0.3. The legacy aspect-ratio adapter remains on 1.x for
its existing component/CSS interface. `bun.lock` is the deployment lockfile;
CI installs it with `bun install --frozen-lockfile`.

The admin uses `react-admin-base-tabler` 0.1.10, following the Pearson Housing
integration. React Router is pinned to the adapter-compatible 7.x version.
Header, sidebar, breadcrumbs, authentication pages and forms support light/dark
themes. Existing API routes, role guards and submission workflows are retained.

```bash
bun install
bun run dev
```

Configure `.env` using `.env.sample`. The backend base includes `/api`; the token
endpoint is `/token` relative to that base. Browser client values must match the
.NET authentication client configuration and are not confidential credentials.
The local default is `http://127.0.0.1:5088/api`; API bases without `/api` are
normalized. Production builds use the Gitea workflow's `VITE_ENDPOINT` value.
The backend must allow the admin origin in `cors:origins`. Registration is only
available when backend `registration:enabled` is true. New passwords require at
least 12 characters. Uploads are authenticated and retain signed CDN URLs.

```bash
node --test tests/api.test.mjs
```

```bash
bun run build
```

Production files are generated in `dist`, matching the Gitea deployment workflow.
Theme changes were checked with real local .NET login at 1440px and 390px across
login/register/reset and submission/users/profile/create screens, including both
themes and the mobile navigation drawer. This does not verify production login,
SMTP delivery, uploads, or full Laravel payload compatibility.
