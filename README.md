# Senior Care CRM — Prototype

Prototype screens for a CRM built for senior care facilities.

## Module 1 — Resident Acquisition

Manages prospective residents from first inquiry through move-in.

| Screen | Status | Location |
|---|---|---|
| Lead Capture (manual intake) | Built | `crm-app/src/features/leadCapture` |

The [Lead Capture specification](docs/module-1-lead-capture-spec.md) documents every
field, validation rule, and what happens on save.

## Running the prototype

```bash
cd crm-app
npm install
npm run dev
```

Then open the URL Vite prints (http://localhost:5173 by default).

Other commands:

```bash
npm run build   # type-check and produce a production build
npm run lint    # oxlint
```

## Stack

React 19, TypeScript, Vite, and Tailwind CSS v4. The prototype holds state in React
only — there is no backend, so saved leads are not persisted between reloads.
