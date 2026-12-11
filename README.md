# AruDash – Customized Mazer Admin Dashboard

A front-end skill assessment built on top of [Mazer](https://github.com/zuramai/mazer), an open-source Bootstrap 5 admin template (MIT license).

The goal was to adapt an existing codebase: customize the UI/theme, add new components, and bind them to external data (a local `data.json` file and a live API endpoint).

---

## ✨ What I changed

### 1. Dashboard bound to `data.json`
- The 4 stat cards (Profile Views, Followers, Following, Saved Posts), the profile card, and the **Profile Visit** bar chart now read their values from `src/static/data/data.json` instead of hard-coded HTML.
- Numbers are formatted with `toLocaleString('en-IN')` (e.g. 2,45,000).

### 2. New **Users** page bound to an API endpoint
- New page: `src/users.html`, added to the sidebar menu.
- Loads users live from `https://jsonplaceholder.typicode.com/users` using `fetch` + `async/await`.
- Features:
  - 🔍 **Live search** (name, email, city, company)
  - 🔃 **Sort by name** (click the "Name" header)
  - 🔢 User count badge that updates with the search
  - ⏳ Loading spinner while fetching
  - ⚠️ Error message if the API fails
  - 📱 Responsive table (`.table-responsive`)

### 3. Custom theme & branding
- Replaced Mazer's default blue with a **purple theme** via `src/assets/static/css/custom.css` (loaded after Mazer's styles so it overrides them).
- Uses CSS variables (`--brand`, `--bs-primary`, …) and works in both **light and dark mode**.
- Replaced the Mazer logo with the **AruDash** brand name.
- Purple accent line on cards, purple chart, purple active menu item, buttons, badges, links and switches.

---

## 🚀 Setup

**Requirements:** Node.js (LTS) and Git.

```bash
git clone https://github.com/arunodaya1/mazer.git
cd mazer
npm install --legacy-peer-deps --ignore-scripts
npm run dev
```

Open **http://localhost:5173** in your browser.

> **Why the extra flags?** Mazer's dependencies have a peer-version conflict (`vite-plugin-static-copy` vs `vite@5`), and one package runs a `husky` install script that isn't needed here. `--legacy-peer-deps --ignore-scripts` installs everything cleanly.

---

## 🧠 How the logic works

### Data flow (Dashboard)
```
data.json  ──fetch──▶  dashboard-data.js  ──▶  elements with id="stat-*", "profile-*", "#chart-profile-visit"
```
1. `loadData()` fetches `./data/data.json` (served from `src/static`, which is Vite's `publicDir` in Mazer's config).
2. `renderStats()` and `renderProfile()` find elements by `id` and set their text.
3. `renderVisitsChart()` clears Mazer's demo chart and draws a new ApexCharts bar chart from `profileVisits`.
4. Errors are caught and logged, so the page still loads if the data file is missing.

### Data flow (Users page)
```
JSONPlaceholder API  ──fetch──▶  users.js  ──▶  table rows (renderTable)
                                     ▲
                     search input / sort click
```
- All users are kept in memory (`allUsers`); search and sort re-render the table from that array without calling the API again.

### How Mazer pages work (what I learned)
- Pages in `src/` are **Nunjucks templates** that extend `src/layouts/master.html`.
- Each page sets `{% set filename = '...' %}` and `{% set title = '...' %}`; the sidebar uses `filename` to highlight the active menu item.
- Sidebar menu items come from `src/sidebar-items.json`.
- Page scripts live in `src/assets/static/js/pages/` and are added inside `{% block js %}`.

---

## 📁 Files added / changed

| File | Change |
|---|---|
| `src/static/data/data.json` | **New** – dashboard data (stats, profile, monthly visits) |
| `src/assets/static/js/pages/dashboard-data.js` | **New** – fetches JSON and renders stats, profile and chart |
| `src/users.html` | **New** – Users page |
| `src/assets/static/js/pages/users.js` | **New** – API fetch, search, sort, loading and error states |
| `src/assets/static/css/custom.css` | **New** – purple theme (light + dark) |
| `src/index.html` | Added `id`s to stat/profile elements, linked `dashboard-data.js` |
| `src/layouts/master.html` | Linked `custom.css` |
| `src/layouts/sidebar.html` | Replaced logo with AruDash brand text |
| `src/sidebar-items.json` | Added **Users** menu item |

---

## 🛠️ Tech used
Bootstrap 5 · JavaScript
 (ES6+: `async/await`, arrow functions, template literals, array methods) · ApexCharts · Vite · Nunjucks

---

## 🙏 Credits
Based on [Mazer](https://github.com/zuramai/mazer) by Saugi (MIT License).