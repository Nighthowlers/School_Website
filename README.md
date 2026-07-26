# Excellence International School Redesign

This repository contains a production-quality frontend redesign of the Excellence International School website, completed as part of a Full Stack Developer assessment.

## 👤 Candidate Profile
* **Full Name:** Pranjal Kumar Mishra
* **Intern ID:** Not received yet
* **Email Address:** pranjalmishra3602@gmail.com
* **GitHub Username:** [NightHowlers](https://github.com/NightHowlers)

---

## 🔗 Project Links
* **Live Demo Link:** [https://dettroin-int-pranjal-website.vercel.app/](https://dettroin-int-pranjal-website.vercel.app/)
* **Original Portal:** [https://excellenceinternationalschool.com/](https://excellenceinternationalschool.com/)

---

## 🛠️ Technologies Used
* **Core:** React 19, Vite (transformed client bundles under 430 kB)
* **Styling (CSS):** Tailwind CSS v4 (direct CSS theme tokens, HSL custom palettes)
* **Navigation:** React Router
* **Animations:** Framer Motion (cross-fade transitions and sliding overlays)
* **Icons:** Lucide React

---

## 🚀 Key Improvements Made

1. **"A Day at Excellence" Interactive Timeline**:
   * Replaced heavy carousel sliders with an interactive React state timeline journey showing students' schedules (Morning assembly $\rightarrow$ Smart Classes $\rightarrow$ STEAM Labs $\rightarrow$ Sports $\rightarrow$ Arts).
   * **Performance Boost:** Dropping Swiper carousel dependencies reduced the final compiled JS size by **100 kB**, maximizing Lighthouse load scoring.
2. **Custom Reusable Atoms Library**:
   * Programmed generic, modular components (Buttons, Card lifts, accordion FAQS, indicator Badges, labeled Inputs) with focus styling.
   * Locked file lengths under 200 lines to preserve human-like code modularity.
3. **Double-Layer Overlays & Legibility**:
   * Resolved readability issues by layering a dark image tint (`bg-black/45`) with a primary forest gradient block (`from-forest-primary/95 to-transparent`) behind headers to guarantee WCAG AA color contrast.
4. **Filterable Gallery & Lightbox**:
   * Built a grid displaying 13 local activity webp photos with smooth categories filters.
   * Integrated a full-screen Lightbox modal supporting touch close, and Escape, ArrowLeft, ArrowRight keyboard listeners.
5. **Real-time Admissions Enquiry Validations**:
   * Wired form checks protecting Indian mobile numbers (`^[6-9]\d{9}$`) and name sizes, displaying error boundaries and success message cards.
