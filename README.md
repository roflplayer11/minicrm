# MiniCRM

A small learning project: a CRM for tracking clients and projects, written in plain HTML, CSS and JavaScript with no frameworks, and served by a small Node.js (Express) server.

I'm building it step by step while learning web development. Each stage adds one real feature; right now the **Clients** page is fully interactive, the other pages are static layouts.

![Dashboard](docs/dashboard.png)

![Clients page](docs/clients.png)

## Tech stack

- HTML5 (semantic markup, forms with built-in validation)
- CSS3
- Vanilla JavaScript (DOM API, events, `localStorage`)
- Node.js + Express 5
- Git / GitHub

## Features

**Working**

- Clients table rendered from a JavaScript array
- Add a client through a form (name, email, status)
- Delete a client
- Clients are saved to `localStorage`, so they survive a page reload (before that they lived only in a JavaScript array and disappeared on every reload)
- Status badges (Active / Inactive)
- Client orbit on the Dashboard: every saved client is a node, active ones close to the center, inactive ones on the outer ring
- Light and dark theme (follows the system), responsive layout, page transitions, no external fonts or CSS libraries
- Express server that serves the app, with a health check: `GET /api/health` returns `{"status":"ok"}`

**Static layout only (no logic yet)**

- Login page (`index.html`): the form does not authenticate, it only opens the dashboard
- Dashboard (`dashboard.html`): the projects and tasks numbers are hard-coded (the client count is real)
- Projects (`projects.html`): projects with task progress, hard-coded
- Tasks (`tasks.html`): placeholder page

## Getting started

You need [Node.js](https://nodejs.org/) installed.

```bash
git clone https://github.com/roflplayer11/minicrm.git
cd minicrm
npm install
node server.js
```

Then open http://localhost:3000 in a browser.

To reset the data to the three demo clients, clear `localStorage` for the page in DevTools (Application → Local Storage).

## Project structure

```
server.js            Express server: serves public/ and /api/health
public/
  index.html         Login page (layout)
  login.js           Opens the dashboard on submit
  dashboard.html     Dashboard (static data, client orbit)
  dashboard.js       Draws the client orbit and counts clients
  clients.html       Clients page
  clients.js         Clients logic: render, add, delete, persist
  clients-data.js    Demo clients and loading, shared by both pages
  projects.html      Projects (layout, static data)
  tasks.html         Tasks (placeholder)
  style.css          Shared styles, colors are variables at the top
  favicon.svg        Site icon
docs/                Screenshots for this README
```

## Roadmap

- [x] Node.js + Express server
- [x] Projects page (layout)
- [x] Redesign: client orbit, floating dock, light and dark themes
- [ ] Tasks page with real tasks (placeholder for now)
- [ ] Edit a client
- [ ] Confirm or undo when deleting a client
- [ ] Search and filter by status
- [ ] Dashboard counters calculated from real data (clients done, projects and tasks left)
- [ ] Show more than 18 active and 18 inactive clients on the orbit
- [ ] REST API for clients, data in a database (SQL) instead of `localStorage`
- [ ] Real authentication

## Author

Veaceslav, [@roflplayer11](https://github.com/roflplayer11)
