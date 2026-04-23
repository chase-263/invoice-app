# Invoice Management App

A fully responsive Invoice Management Application built with React, based on the provided Figma design.

## 🌐 Live URL
https://your-vercel-url.vercel.app

## 📁 GitHub Repository
https://github.com/chase-263/invoice-app

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v16 or higher)
- npm

### Installation

1. Clone the repository:
   git clone <your-github-repo-url>
   cd invoice-app

2. Install dependencies:
   npm install

3. Start the development server:
   npm start

4. Open your browser at:
   http://localhost:3000

### Production Build
   npm run build

---

## 🏗️ Architecture Explanation

### Tech Stack
- **React** (Create React App) — UI framework
- **LocalStorage** — Data persistence across sessions
- **CSS Custom Properties** — Theming system (light/dark mode)
- **League Spartan** — Typography (Google Fonts)

### Component Structure
src/
├── components/
│   ├── Header.jsx          # Sidebar/top nav with theme toggle
│   ├── InvoiceList.jsx     # Main list page with filter
│   ├── InvoiceDetail.jsx   # Full invoice detail view
│   ├── InvoiceForm.jsx     # Create & edit form (slide-in panel)
│   ├── StatusBadge.jsx     # Reusable status pill component
│   ├── FilterBar.jsx       # Checkbox filter dropdown
│   ├── DeleteModal.jsx     # Confirmation modal
│   └── EmptyState.jsx      # Empty list illustration
├── context/
│   └── ThemeContext.jsx    # Global light/dark theme provider
├── hooks/
│   └── useInvoices.js      # All CRUD logic + LocalStorage sync
├── utils/
│   └── helpers.js          # Date, currency, ID helpers
├── data/
│   └── sampleData.js       # Pre-loaded sample invoices
└── styles/
└── global.css          # All styles + CSS design tokens
### Data Flow
- `useInvoices` hook manages all invoice state
- State is synced to `localStorage` on every change
- `ThemeContext` provides theme to all components
- `App.jsx` controls view routing (list → detail → form)

---

## ⚖️ Trade-offs

1. **No routing library** — Used simple `useState` for view management instead of React Router to keep the project lightweight and focused on React fundamentals.

2. **CSS over Tailwind/CSS Modules** — Used a single `global.css` with CSS custom properties for theming. This makes the design system easy to see in one place but means class names are global.

3. **LocalStorage over IndexedDB** — LocalStorage is simpler and sufficient for this app's data size. IndexedDB would be better for large datasets or offline-first apps.

4. **Create React App** — Chosen for simplicity and zero config. Vite would offer faster builds in production.

---

## ♿ Accessibility Notes

- All form fields use proper `<label>` elements with `htmlFor`
- All buttons use `<button>` elements (never `<div>` or `<a>`)
- Delete modal:
  - Focus is trapped inside while open
  - Closes on `ESC` key
  - Uses `role="dialog"` and `aria-modal="true"`
  - `aria-labelledby` and `aria-describedby` for screen readers
- Status badges use `role="status"`
- Empty state uses `aria-live="polite"`
- Invoice list uses `aria-label` on the `<ul>`
- Each invoice card has descriptive `aria-label`
- Theme toggle has `aria-label` describing the action
- Color contrast meets WCAG AA in both light and dark modes
- Keyboard navigable throughout

---

## 🌟 Improvements Beyond Requirements

1. **Send Invoice** — Draft invoices can be sent (status → Pending) directly from the detail view
2. **Edit restriction** — Paid invoices cannot be edited (Edit button hidden)
3. **Auto-calculated totals** — Item totals and invoice grand total update in real-time as you type
4. **Payment due auto-calculation** — Due date is automatically calculated from invoice date + payment terms
5. **Random ID generation** — New invoices get a unique 2-letter + 4-number ID matching the Figma format
6. **Responsive subtitle** — Shows shorter text on mobile ("7 invoices") vs desktop ("There are 7 total invoices")
7. **Hover states** — All interactive elements (cards, buttons, inputs, filters) have visible hover states
8. **Form focus management** — First input is auto-focused when form opens