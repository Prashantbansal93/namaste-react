# 🍔 Swiggy Clone (React Learning Project)

> ⚠️ **Early stage:** despite the name, this repo currently contains only the foundational React setup from the first couple of lectures of Akshay Saini's *Namaste React* course. There is no Swiggy-specific UI, restaurant data, or API integration yet — this README describes what's actually here today.

## 📌 What's actually implemented right now

- Basic `React.createElement()` usage (no JSX yet) — building nested `div`/`h1` elements manually to understand how React's element tree works
- Rendering to the DOM via `ReactDOM.createRoot().render()`
- Parcel configured as the dev server & bundler (`npm start` → `parcel index.html`)
- A minimal `index.html` / `index.css` shell with a `#root` mount point

## 🧠 What this project is learning/practicing

Notes in `notes/lec1.md` and `notes/lec2.md` track course concepts as they're learned:
- How `React.createElement` composes nested elements, and how render order/replacement works
- Why Parcel is used as a bundler ("ignite" your code, make it production-ready)
- `devDependencies` vs regular `dependencies`
- `^` (caret) vs `~` (tilde) versioning in `package.json`, and why caret is generally preferred
- What `node_modules` is and why it's safe to delete (regenerable from `package.json` + lockfile)

## 🧪 Tech Stack

- React 18, ReactDOM 18
- Parcel (bundler/dev server)
- Plain JS (no JSX transform in use yet — `React.createElement` is called directly)

## 🛠️ Getting Started

```bash
npm install
npm start        # runs parcel index.html, opens a dev server
```

```bash
npm run build     # production build via parcel build index.html
```

## 📁 Project Structure

```
Swiggy-Clone-master/
├── index.html          # entry HTML, mounts #root
├── index.css
├── app.js                # React.createElement demo (current entry point)
├── notes/
│   ├── lec1.md             # course notes: element rendering/order
│   └── lec2.md              # course notes: Parcel, bundlers, dependency types
├── dist/                     # Parcel build output (should be gitignored)
├── .parcel-cache/              # Parcel cache (should be gitignored)
├── tempCodeRunnerFile.js         # scratch file from an editor run — safe to delete
└── package.json
```

## 📈 Next Steps (to actually become a Swiggy clone)

Based on where the *Namaste React* course goes next, and what the repo name implies, upcoming work would typically include:
- Switching from `React.createElement` to JSX
- Building a functional `Header` and restaurant `Body`/card components
- Fetching real restaurant data from Swiggy's public API
- Adding routing (React Router) for restaurant detail pages
- State management for cart/search (Context API or Redux)

## 🧹 Cleanup suggestions

- Add `dist/`, `.parcel-cache/`, and `node_modules/` to `.gitignore` (currently your `.gitignore` file is empty)
- Remove `tempCodeRunnerFile.js` — it's leftover scratch code, not part of the app
- Expand `README.md` as real Swiggy-clone features get added, rather than describing the end goal upfront

## 🧑‍🎓 About

A React fundamentals learning project (Namaste React course by Akshay Saini), working toward becoming a Swiggy-style restaurant browsing app.
