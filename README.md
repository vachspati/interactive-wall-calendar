# 🗓️ Interactive Wall Calendar Component

A beautifully crafted, interactive wall calendar built with **Next.js** and **vanilla CSS**. Inspired by physical wall calendars with a modern digital twist — featuring date range selection, integrated notes, seasonal hero images, dark mode, and responsive design.

## ✨ Features

### Core
- **Wall Calendar Aesthetic** — Hero image section with diagonal SVG wave separator and spiral binding, mimicking a real physical wall calendar
- **Day Range Selector** — Click to select start/end dates with clear visual states (start, end, in-range highlighting)
- **Integrated Notes** — Add notes linked to selected date ranges or as general month memos. Notes persist via `localStorage`
- **Fully Responsive** — Desktop shows side-by-side notes + grid layout; mobile gracefully stacks vertically

### Creative Extras
- **🌙 Dark/Light Theme Toggle** — Smooth theme switching with full dark mode support
- **🎨 Seasonal Hero Images** — AI-generated landscape images change with the season (winter/spring/summer/autumn)
- **📅 Page Flip Animation** — Calendar grid flips when navigating months
- **🎉 Holiday Markers** — Built-in holiday indicators with hover tooltips
- **📝 Note Indicators** — Blue dots on dates that have linked notes
- **🔄 localStorage Persistence** — Notes and theme preference saved across sessions
- **🌊 Diagonal Wave Separator** — SVG wave between hero and grid, inspired by the reference design
- **⭕ Spiral Binding** — Decorative spiral rings between sections

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm

### Installation

```bash
# Clone the repo
git clone https://github.com/your-username/interactive-calendar.git
cd interactive-calendar

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Architecture

```
src/
├── app/
│   ├── layout.js        # Root layout with SEO metadata
│   ├── page.js          # Main page — state management hub
│   └── globals.css      # Complete design system
└── components/
    ├── CalendarHero.js   # Hero image with navigation
    ├── CalendarGrid.js   # Date grid with range selection
    ├── NotesPanel.js     # Notes CRUD panel
    └── SpiralBinding.js  # Decorative spiral effect
```

### Design Decisions
- **Vanilla CSS over CSS-in-JS** — Chosen for performance, zero runtime overhead, and easy theming via CSS custom properties
- **CSS Custom Properties** — All colors, shadows, and transitions are tokenized for easy theme switching
- **Component Architecture** — Each component is focused and reusable with clear prop interfaces
- **Client-side Persistence** — `localStorage` for notes and theme (no backend needed per requirements)
- **Monday-first Calendar** — Grid starts on Monday following the reference design

## 🎨 Tech Stack
- **Next.js 16** — React framework
- **Vanilla CSS** — Custom properties, responsive design
- **Google Fonts** — Inter + Playfair Display
- **AI-Generated Images** — Seasonal hero photography

## 📱 Responsive Breakpoints
| Breakpoint | Layout |
|---|---|
| > 900px | Side-by-side: Notes panel + Calendar grid |
| 600–900px | Stacked: Grid on top, Notes below |
| < 600px | Compact: Smaller typography, tighter spacing |

## License
MIT
