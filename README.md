# Office Hub

**Clients, tasks, team chat, bookings and field work for a small office, in one app, in English and Urdu.**

<a href="docs/screenshots/dashboard.png"><img src="docs/screenshots/dashboard.png" alt="Dashboard: attendance, low stock, weekly goals, visits, errands and approvals at a glance" width="100%"></a>

[![CI](https://github.com/xitas/office-hub/actions/workflows/ci.yml/badge.svg)](https://github.com/xitas/office-hub/actions/workflows/ci.yml)
![Python 3.13](https://img.shields.io/badge/Python-3.13-3776AB?logo=python&logoColor=white)
![Django 5.2](https://img.shields.io/badge/Django-5.2_LTS-092E20?logo=django&logoColor=white)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)

Office Hub is a CRM for small-to-mid-sized offices, built with a Django REST API and a React frontend. The feature roadmap and progress tracker are in [PLAN.md](PLAN.md).

## Contents

- [Features](#features)
- [Screenshots](#screenshots)
- [Prerequisites](#prerequisites)
- [First-time setup](#first-time-setup)
- [Running everything (Windows)](#running-everything-windows)
- [Background jobs](#background-jobs)
- [Tests](#tests)
- [Dependency updates](#dependency-updates)
- [Translations (English / Urdu)](#translations-english--urdu)
- [Visual review](#visual-review)
- [Security notes](#security-notes)
- [Adding a module](#adding-a-module)

## Features

Grouped as in the app's menu. Every page works in light and dark mode, in English and in Urdu (right to left), on desktop and on phones. Each role (admin, manager, staff) sees only what it is allowed to.

**Clients**
- **Contacts and companies:** people and organisations you work with, with tags, owners, import and CSV export.
- **Lead pipeline:** a board from first touch to won or lost, with "no contact in N days" warnings.
- **Communication log:** every call, meeting, email, WhatsApp message and note with clients and vendors.
- **Templates:** ready-made quotations, reminders and thank-you notes, filled in for each contact (English and Urdu).

**Work**
- **Tasks:** list, board (drag between columns) and calendar views, with checklists, comments, @mentions, files and repeats.
- **Calendar:** meetings, office events, holidays, task deadlines, bookings, leave and visits in one place.
- **Weekly plan:** each team's goals for the week and how far they've got.

**Team**
- **Chat:** channels and direct messages, live, with mentions, files and message search.
- **Announcements:** news for the office or a department, pinned posts and read receipts.
- **Team directory:** find colleagues and get in touch.
- **Attendance:** check in and out, and see who is in today.
- **Leave:** balances, requests and approvals, and who is off.

**Office**
- **Bookings:** rooms, projectors and vehicles on a timeline, with approvals where needed.
- **Rooms and resources:** what can be booked, by whom.
- **Supplies:** stock levels, low-stock alerts and purchase requests.
- **Expenses:** claims with receipts, and manager approval.

**Field**
- **Field visits:** who goes where and when, with check-ins and visit reports.
- **Map:** visits, check-ins, clients and vendors on an OpenStreetMap map.
- **Errands:** couriers, pickups, deliveries and bank visits, with proof photos.
- **Vendors:** local suppliers and service people, with ratings and logged calls.

**Insights**
- **Reports:** task completion, overdue tasks, client interactions, lead pipeline, field visits, errands and attendance, exported to PDF or Excel.

**Admin**
- **Users and departments:** accounts, roles, departments and managers.
- **Organisation settings:** currency, time zone, date and time formats, office hours, working days and attendance rules.
- **System status and audit log:** health of the database, background jobs and live updates, and who changed what, and when.

Also: global search (<kbd>Ctrl</kbd>+<kbd>K</kbd>), quick add, notifications, two-factor sign-in, and badges in the menu for things waiting on you.

## Screenshots

All screenshots use the demo data from `python manage.py seed_demo`; phone numbers and e-mail addresses are blanked out.

<table>
  <tr>
    <td width="50%"><a href="docs/screenshots/dashboard.png"><img src="docs/screenshots/dashboard.png" alt="Dashboard in light mode"></a><br><sub><b>Dashboard</b>, light mode</sub></td>
    <td width="50%"><a href="docs/screenshots/dashboard-dark.png"><img src="docs/screenshots/dashboard-dark.png" alt="Dashboard in dark mode"></a><br><sub><b>Dashboard</b>, dark mode</sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/contacts.png"><img src="docs/screenshots/contacts.png" alt="Contacts list with status, city, tags and owner"></a><br><sub><b>Contacts</b>, with filters by status, company, city, tag and owner</sub></td>
    <td><a href="docs/screenshots/pipeline.png"><img src="docs/screenshots/pipeline.png" alt="Lead pipeline board"></a><br><sub><b>Lead pipeline</b> board, from new to won or lost</sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/task.png"><img src="docs/screenshots/task.png" alt="Task with checklist and comments"></a><br><sub>A <b>task</b> with its checklist and comments</sub></td>
    <td><a href="docs/screenshots/task-board.png"><img src="docs/screenshots/task-board.png" alt="Task board"></a><br><sub><b>Task board</b>: drag a card to change its status</sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/chat.png"><img src="docs/screenshots/chat.png" alt="Team chat channel"></a><br><sub><b>Chat</b>: channels and direct messages</sub></td>
    <td><a href="docs/screenshots/map.png"><img src="docs/screenshots/map.png" alt="Field visits map"></a><br><sub><b>Map</b> of this week's field visits, clients and vendors</sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/bookings.png"><img src="docs/screenshots/bookings.png" alt="Bookings timeline for rooms, projector and vehicle"></a><br><sub><b>Bookings</b>: rooms, projector and car on one timeline</sub></td>
    <td><a href="docs/screenshots/calendar.png"><img src="docs/screenshots/calendar.png" alt="Office calendar week view"></a><br><sub>Office <b>calendar</b>: meetings, deadlines and bookings</sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/report.png"><img src="docs/screenshots/report.png" alt="Field visits report"></a><br><sub>A <b>report</b> (field visits) with PDF and Excel export</sub></td>
    <td><a href="docs/screenshots/report-pdf.png"><img src="docs/screenshots/report-pdf.png" alt="The same report exported as PDF"></a><br><sub>The same report as a <b>PDF</b></sub></td>
  </tr>
  <tr>
    <td><a href="docs/screenshots/urdu-dashboard.png"><img src="docs/screenshots/urdu-dashboard.png" alt="Dashboard in Urdu, right to left"></a><br><sub><b>Urdu</b>: the whole app switches to right to left</sub></td>
    <td><a href="docs/screenshots/urdu-announcement.png"><img src="docs/screenshots/urdu-announcement.png" alt="An announcement written in Urdu"></a><br><sub>An <b>announcement</b> written in Urdu, with read receipts</sub></td>
  </tr>
</table>

**On phones**

<table>
  <tr>
    <td width="33%"><a href="docs/screenshots/phone-dashboard.png"><img src="docs/screenshots/phone-dashboard.png" alt="Dashboard on a phone"></a><br><sub><b>Dashboard</b></sub></td>
    <td width="33%"><a href="docs/screenshots/phone-task.png"><img src="docs/screenshots/phone-task.png" alt="A task on a phone"></a><br><sub>A <b>task</b> and its checklist</sub></td>
    <td width="33%"><a href="docs/screenshots/phone-menu.png"><img src="docs/screenshots/phone-menu.png" alt="The More menu on a phone, grouped by area"></a><br><sub>The <b>More</b> menu, grouped by area</sub></td>
  </tr>
</table>

**Creating a task and moving it on the board**

<img src="docs/screenshots/task-flow.gif" alt="Creating a task, then dragging it from To do to In progress" width="100%">

## Prerequisites

- Python 3.13
- Node.js 22+
- PostgreSQL 16+ (Windows installer: <https://www.postgresql.org/download/windows/>)
- Docker Desktop, to run Redis locally (Redis has no native Windows build). Redis is used by background jobs (Celery), live updates (Channels), rate limiting and WebSocket tickets. Without it the app still runs, with in-process fallbacks.
- Google Chrome (only for `npm run review`)

**Use PowerShell on Windows** (Windows Terminal, or VS Code's terminal set to PowerShell) for every command in this README, including the scripts in `scripts\`. Git Bash starts programs with a lower-case drive letter (`e:\code\…` instead of `E:\code\…`); Vite then saw the same files under two names, the dev server answered "Outdated Optimize Dep" and production builds crashed on load. `vite.config.ts` now corrects the drive letter, but PowerShell is the setup that is tested.

## First-time setup

**Backend**

```powershell
cd backend
python -m venv .venv
.venv\Scripts\activate          # macOS/Linux: source .venv/bin/activate
pip install -r requirements-dev.txt -c requirements-lock.txt   # the exact versions CI uses; run again after the lock changes
copy .env.example .env          # then fill in DATABASE_URL and FIELD_ENCRYPTION_KEYS (see the comments)
```

Create a database user and database once, as the `postgres` superuser (pick your own password and put it in `DATABASE_URL`):

```sql
CREATE ROLE crm WITH LOGIN PASSWORD 'choose-a-password' CREATEDB;   -- CREATEDB lets tests create a temporary database
CREATE DATABASE office_crm OWNER crm ENCODING 'UTF8' TEMPLATE template0;
```

Then:

```powershell
python manage.py migrate
python manage.py seed_demo      # demo users, all with password Demo@12345 (admin@office.test, sales.manager@office.test, hamza@office.test, …)
```

**Frontend**

```powershell
cd frontend
npm install
```

## Running everything (Windows)

One command, from PowerShell (not Git Bash), starts Redis (Docker), applies migrations, and opens a window each for Django, the Celery worker, Celery Beat and the frontend:

```powershell
.\scripts\dev.ps1               # add -SkipMigrate to skip migrations
```

Or start each part yourself, each in its own PowerShell terminal:

| What | Command (from the folder shown) |
|---|---|
| Redis | `docker compose up -d redis` (repository root) |
| Mailpit (development email) | `docker compose up -d mailpit`, then open http://localhost:8026 to read every email the app sends |
| Django: API + WebSockets | `.venv\Scripts\python manage.py runserver` (`backend`) |
| Celery worker | `.venv\Scripts\celery -A config worker --pool=solo -l info` (`backend`) |
| Celery Beat (scheduler) | `.venv\Scripts\celery -A config beat -l info` (`backend`) |
| Frontend | `npm run dev` (`frontend`) |

Notes:
- **Worker pool on Windows:** the worker needs `--pool=solo` there; Celery's default pool doesn't work on Windows.
- **Where things are:** app at <http://localhost:5173>; API docs at <http://localhost:8000/api/docs/>; health at **Administration → System status**.
- **Stopping:** close a window to stop that process. `docker compose down` stops Redis; its data is kept in a Docker volume.

## Background jobs

- **Tasks:** Celery tasks live in each app's `tasks.py`. Emails are sent by the `send_email` task, which retries with backoff. Use `apps.core.email.queue_email()`, which enqueues the task only after the database transaction commits.
- **Schedules:** stored in the database (django-celery-beat) and editable in Django admin under *Periodic tasks*. A one-minute **heartbeat** job proves that Beat and the worker are both running; see System status.
- **Without Redis** (`REDIS_URL` empty): tasks run inline inside the web request, and rate limits and live updates only work within a single process.

## Tests

```powershell
cd backend; .venv\Scripts\python -m pytest    # fast: in-memory SQLite, no Redis needed (Celery runs inline)
.\scripts\test-postgres.ps1                   # full suite on PostgreSQL, plus Redis tests if the container runs
.\scripts\test-ci.ps1                         # exactly as CI runs it (Docker); use before pushing
cd frontend; npx tsc -b; npm run lint; npm test; npm run build
```

- **Same as CI:** `test-ci.ps1` runs `docker-compose.test.yml`, the file the GitHub Actions job uses: the pinned Python image, the packages in `backend\requirements-lock.txt`, PostgreSQL 17 and Redis (throwaway, no host ports), UTC. After changing `requirements.txt` or `requirements-dev.txt`, run `.\scripts\test-ci.ps1 -Lock` to update the lock file.
- **Tests never read `backend\.env`:** they use only `config/settings/test.py` and `TEST_DATABASE_URL` / `TEST_REDIS_URL`, so every machine runs them the same way.
- **Postgres runs:** `test-postgres.ps1` reads the server from `DATABASE_URL` in `backend\.env`. Django creates and drops a temporary `test_office_crm` database, so your data isn't touched. It warns when your Python or packages differ from CI's.
- **Redis tests:** they use Redis database 15.
- **CI:** GitHub Actions (`.github/workflows/ci.yml`) runs the backend tests (via `docker-compose.test.yml`) plus the frontend type-check, lint, tests, build and dependency audits, on every push and pull request.

## Dependency updates

- **Audits in CI** (the alarm): `pip-audit` on `backend\requirements-lock.txt` and `npm audit --omit=dev` fail the build when a version we use gets a security advisory.
- **Dependabot** (`.github/dependabot.yml`) checks weekly (Monday) for pip, npm, GitHub Actions and the Docker images in the compose files. Per ecosystem: minor and patch updates in one pull request, majors one each, at most 3 open at a time; security updates as soon as an advisory is published, also grouped into one pull request. `i18next` and `react-i18next` always come together. Held back on purpose (a decision, not a routine update): Django majors (we run 5.2 LTS), `@types/node` majors (CI runs Node 24) and Python 3.14+ in the test image.
- **Backend lock:** `backend\requirements-lock.txt` pins every package, including indirect ones. Dependabot updates those pins (and raises a minimum in `requirements.txt` only when needed), so CI tests exactly what a pull request proposes. It doesn't re-resolve the whole set: if the CI install fails with a version conflict, check out the branch, run `.\scripts\test-ci.ps1 -Lock`, and push the regenerated lock. GitHub's dependency graph reads only `requirements.txt` (minimums), so the CI `pip-audit` of the lock stays the real check.

## Translations (English / Urdu)

- **Frontend text:** `frontend/src/i18n/locales/en.json` and `ur.json`.
- **Backend text** (error messages, notifications, audit labels): `backend/locale/ur/LC_MESSAGES/django.po`. After editing it, run `python manage.py compile_translations` (pure Python; GNU gettext isn't needed) and commit both the `.po` and `.mo` files. The frontend sends the UI language as `Accept-Language`, so API text comes back in the user's language.

## Visual review

`npm run review` (in `frontend/`) signs in as each demo role and screenshots every page in light/dark, English/Urdu, desktop (1440px) and phone (390px).
- **What it flags:** horizontal overflow, off-screen menus, clipped text, wrong text direction and console errors.
- **Output:** `review-screenshots/` (git-ignored), with a `report.json`.
- **Before running it:** start the backend with seeded demo data and `LOGIN_THROTTLE_RATE=1000/min` (the script signs in many times), plus `npm run dev`.

## Security notes

- **2FA secrets:** encrypted in the database with `FIELD_ENCRYPTION_KEYS`, which is separate from `DJANGO_SECRET_KEY`. Back the key up; without it, existing 2FA setups can't be read. To rotate, add a new key first in the list, run `python manage.py reencrypt_fields`, then remove the old key.
- **Profile photos:** max 2 MB; JPEG, PNG or WebP only. Files are checked by decoding the image, then re-encoded at 512px or less, which removes all metadata (including GPS location). Also cap request size at the web server, e.g. nginx `client_max_body_size 3m;`.
- **Rate limiting:** login limits are stored in Redis, so they apply across all processes. Behind a reverse proxy, set `NUM_PROXIES` so client IPs come from the proxy's `X-Forwarded-For` and not from a header the client can forge.
- **WebSockets:** connections use a single-use ticket valid for 30 seconds (`POST /api/v1/auth/ws-ticket/`). Access tokens never appear in URLs.
- **Production** (`config.settings.prod`): the app refuses to start without exact `DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS` and `FIELD_ENCRYPTION_KEYS`. It sets HSTS, a Content-Security-Policy, Referrer-Policy and Permissions-Policy, and turns API docs off by default. Check it with `python manage.py check --deploy --settings=config.settings.prod`.
- **Frontend host:** the built app has no inline scripts and serves its own fonts (Geist and Noto Nastaliq Urdu, no Google Fonts), so the server that hosts it can send a strict policy, e.g. `Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https://tile.openstreetmap.org; connect-src 'self' wss:; object-src 'none'; frame-ancestors 'none'; base-uri 'self'` (the tile host is for the map's OpenStreetMap tiles).

## Adding a module

Use an existing key from the permission matrix in `apps/core/permissions.py`. Add `AuditedViewSetMixin` and `ModulePermission` to its viewsets, and register search sources and dashboard widgets in the app's `ready()`. Then set `enabled: true` for its entry in `frontend/src/lib/modules.ts`.
