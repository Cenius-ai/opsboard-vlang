# OpsBoard — V monitoring dashboard reference implementation

This repository contains the complete source for **OpsBoard**, an open-source monitoring dashboard built with V. An ops dashboard built with Next.js (app router) and email/password login. Everything OpsBoard needs to run is here — code, seed data, install scripts. Apache-2.0-licensed — use OpsBoard commercially, self-host it, or [remix OpsBoard on cenius.ai](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang) to make it yours.


[![License: Apache 2.0](https://img.shields.io/badge/License-Apache%202.0-blue.svg)](LICENSE) ![Stack](https://img.shields.io/badge/Stack-V-3b82f6) [![Built with cenius.ai](https://img.shields.io/badge/Built%20with-cenius.ai-8b5cf6)](https://cenius.ai)

[![Open in cenius.ai](https://img.shields.io/badge/▶%20Open%20%26%20edit%20in-cenius.ai-8b5cf6?style=for-the-badge)](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang)

> **▶ [Open & edit in cenius.ai](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang)** — one click to an editable workspace: describe changes in plain English, get an instant preview, one-click deploy and host. Modifications made on the platform come with full rebrand & relicense rights.

_Local clone? See [Quick start](#quick-start) below. cenius.ai is the zero-setup path._

## Demo

![OpsBoard demo — monitoring dashboard built with V](.github/media/hero.gif)

▶ **[Watch the full demo video](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang)** — the complete walkthrough, playing on the project's cenius.ai page · [MP4 file](.github/media/demo.mp4)

## Screenshots

<img src=".github/media/shot-1.png" width="32%" alt="OpsBoard monitoring dashboard screenshot 1"/> <img src=".github/media/shot-2.png" width="32%" alt="OpsBoard monitoring dashboard screenshot 2"/> <img src=".github/media/shot-3.png" width="32%" alt="OpsBoard monitoring dashboard screenshot 3"/>

## Usage guide

Once the development server is running (`npm run dev`), visit [http://localhost:3000](http://localhost:3000).

### Login Page

- You will be redirected to `/login` if not authenticated.
- Enter the demo credentials shown on screen: **`cenius@cenius.ai`** / **`cenius`**.
- Click "Sign in".

### Dashboard

After login, the left sidebar appears. The default view is the Dashboard at `/`.

- **Metric Cards**: Display live-seeming metrics like total active incidents, resolved incidents, uptime, etc.
- **System Status**: A strip at the bottom shows the last check time and a green dot indicating all systems operational.

### Incidents

Click **Incidents** in the sidebar or visit `/incidents`.

- Use the filter bar to narrow incidents by **status** (open/resolved) or **severity** (low/medium/high/critical).
- The table lists each incident with title, description, status, severity, and reported time.
- Pagination controls appear at the bottom if there are more than 8 incidents.

### Team

Click **Team** to see `/team`.

- Cards show each team member's name, role, email, and phone.
- Displays the total number of members at the top.

### Settings

Click **Settings** to open `/settings`.

- A form pre‑filled with your current name and email from the session.
- Fields are editable in the UI, but changes are not persisted (demo environment).

### Navigation

Use the left sidebar to switch between Dashboard, Incidents, Team, and Settings. The current page is highlighted.

_Full guide: [`USAGE.md`](USAGE.md)_

## Features

- User Authentication
- Dashboard Metrics
- Incidents Table with Filters
- Team Members Page
- Settings Page
- Sidebar Navigation

## Quick start

```bash
./install.sh   # installs dependencies + seeds demo data
```

See [`INSTALL.md`](INSTALL.md) for full setup and usage instructions.

## Architecture

`install.sh` wires up dependencies and loads seed records; after it runs the app has real data to show. The V codebase (52 files) is self-contained — no external services needed to evaluate it. Top-level layout: `src/`. Full setup details: [`INSTALL.md`](INSTALL.md).

## FAQ

### How do I run OpsBoard on my own server?

Pull the repo, run `./install.sh`, and you are up — the script installs packages and pre-seeds the database. [`INSTALL.md`](INSTALL.md) covers any platform-specific tweaks.

### How is OpsBoard built technically?

V end-to-end. Every file you need to run the app is here in this repository — code, configuration, seed data. Highlights include team Members Page.

### Does the OpsBoard license allow commercial use?

Yes. The code is Apache-2.0-licensed — use it, modify it, and ship it commercially. See [LICENSE](LICENSE).

### Can I remove the OpsBoard name and use my own?

Absolutely. [Open it on cenius.ai](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang) and remix it there — platform modifications come with full rebrand and relicense rights over your derivative, so the result is entirely yours.

### What if I want to add features to OpsBoard without coding?

Non-developers can use [cenius.ai](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang) to make changes. Describe your goal in everyday language and the platform delivers an updated, ready-to-run project — zero coding on your part.

## License & rebranding

Released under the [Apache License 2.0](LICENSE) (© 2026 Cenius AI) — free for personal and commercial use. The Cenius name/logo are trademarks (see NOTICE).

**Need a customized version?** [Remix this app on cenius.ai](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang) — modifications made on the platform come with **full rebrand & relicense rights** over your derivative.

## Built with cenius.ai

This entire application — code, design, seeded demo data — was generated on **[cenius.ai](https://cenius.ai)** from a plain-English description.

- 🚀 [Build your own app on cenius.ai](https://cenius.ai)
- 🎛️ [Remix OpsBoard on the marketplace](https://cenius.ai/marketplace/p/opsboard?ref=gh&utm_campaign=opsboard-vlang) — open it in a workspace, prompt for changes, and ship your own version.

More open-source apps: [the Cenius-ai catalog](https://github.com/Cenius-ai) · [showcase index](https://github.com/Cenius-ai/showcase)
