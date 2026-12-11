# Login UI

A small React 19 + Vite authentication-flow prototype with two routes:

- `/`: login form with basic client-side email/required-field validation.
- `/dashboard`: demo dashboard route guarded by the presence of a token in browser local storage.

## Current status

This repository is a **frontend demonstration**, not a production authentication system. The login page currently sends credentials to the public Reqres demo API and stores the returned token in `localStorage`. The dashboard checks only whether a token exists. This does not provide server-side session validation, authorization, secure cookie handling, refresh-token rotation, or protection against token theft.

Do not use real customer credentials or deploy this flow as production authentication. Before production use, integrate a trusted backend or identity provider, validate sessions server-side, use secure HttpOnly cookies where appropriate, add CSRF protections, rate limiting, account recovery, and security tests.

## Stack

- React 19
- Vite 8
- React Router 7
- Axios
- ESLint 10

## Requirements

- Node.js 20 or newer
- npm

## Local development

```bash
npm ci
npm run dev
```

Vite prints the local development URL in the terminal.

## Quality checks

```bash
npm run lint
npm run build
npm run preview
```

GitHub Actions runs lint and production build on pull requests and pushes to `master`.

## Project structure

```text
src/
  Pages/
    Login.jsx
    Dashboard.jsx
  App.jsx
  main.jsx
  index.css
public/
```

## Environment and secrets

No environment variables are currently required. If an API endpoint is introduced, document its public client-side variable in an example file. Never put private API keys, signing secrets, database credentials, or service-role keys in Vite `VITE_*` variables because those values are bundled for browser access.

## Contribution

See [CONTRIBUTING.md](CONTRIBUTING.md) for the branch and pull-request workflow. Security reports should follow [SECURITY.md](SECURITY.md).

## License

No license file is currently present. Unless a license is added, reuse and redistribution permissions are not granted by default.
