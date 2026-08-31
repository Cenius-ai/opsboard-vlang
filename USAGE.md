# Usage

Once the development server is running (`npm run dev`), visit [http://localhost:3000](http://localhost:3000).

## Login Page

- You will be redirected to `/login` if not authenticated.
- Enter the demo credentials shown on screen: **`cenius@cenius.ai`** / **`cenius`**.
- Click "Sign in".

## Dashboard

After login, the left sidebar appears. The default view is the Dashboard at `/`.

- **Metric Cards**: Display live-seeming metrics like total active incidents, resolved incidents, uptime, etc.
- **System Status**: A strip at the bottom shows the last check time and a green dot indicating all systems operational.

## Incidents

Click **Incidents** in the sidebar or visit `/incidents`.

- Use the filter bar to narrow incidents by **status** (open/resolved) or **severity** (low/medium/high/critical).
- The table lists each incident with title, description, status, severity, and reported time.
- Pagination controls appear at the bottom if there are more than 8 incidents.

## Team

Click **Team** to see `/team`.

- Cards show each team member's name, role, email, and phone.
- Displays the total number of members at the top.

## Settings

Click **Settings** to open `/settings`.

- A form pre‑filled with your current name and email from the session.
- Fields are editable in the UI, but changes are not persisted (demo environment).

## Navigation

Use the left sidebar to switch between Dashboard, Incidents, Team, and Settings. The current page is highlighted.