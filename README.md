# Excellence International School Website Redesign

A production-quality frontend redesign of the **Excellence International School** website, developed with a modern, high-performance, and accessible React architecture.

## 🚀 Technology Stack
* **Framework**: React 19 (Functional Components + Custom Hooks)
* **Build Tool**: Vite
* **Styling**: Tailwind CSS v4 (Mobile-first, fluid typography, no inline styles)
* **Routing**: React Router (Smooth client-side path handling)
* **Icons**: Lucide React
* **Sliders**: Swiper (Hero banner and reviews carousel)
* **Animations**: Framer Motion (GPU-accelerated page transitions & accordion heights)
* **Deployment**: Vercel

---

## 🎨 Visual Identity & Theme
Inspired by minimalist premium UI styling (Apple/Stripe/Linear aesthetics), utilizing:
* **Primary color**: Deep Forest Emerald (`hsl(158, 60%, 10%)`)
* **Accent color**: Champagne Antique Gold (`hsl(46, 65%, 52%)`)
* **Background neutral**: Warm Alabaster (`hsl(48, 20%, 98%)`)
* **Typography**:
  * Heading font: `Outfit` (Modern, clean, architectural)
  * Body font: `Plus Jakarta Sans` / `Inter` (Optimized for readability)

---

## 📁 Folder Structure
The codebase follows a modular, domain-driven structure:
* `src/components/ui/`: Atomic, reusable UI components (Button, Input, Accordion, Card).
* `src/components/layout/`: Shared layout headers, footers, and top notification bars.
* `src/components/common/`: Common cross-cutting concerns (SEO headers, loading states).
* `src/features/`: Feature-based logic and components (Home views, Admissions workflows, Academics details).
* `src/config/`: Centralized static data configurations (menu links, school info, mock data structures) to separate content from markup.
* `src/hooks/`: Custom stateful React hooks for UI actions and validations.
* `src/utils/`: Generic utility helpers.

---

## 💻 Getting Started

### Installation
1. Clone the repository.
2. Install the package dependencies:
   ```bash
   npm install
   ```

### Running Locally
To launch the hot-reloading development server:
   ```bash
   npm run dev
   ```

### Production Build
To build and check the production output (minified JS/CSS):
   ```bash
   npm run build
   ```
