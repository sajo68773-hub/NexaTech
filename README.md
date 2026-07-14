# NexaTech Solutions — Corporate Business Website

A modern, fully responsive multi-page corporate website for a software house / IT company, built with **HTML5, CSS3 and Vanilla JavaScript**.

## 📁 Folder Structure
```
NexaTech-Solutions/
│
├── index.html          Home page
├── about.html           About page
├── services.html         Services page
├── portfolio.html        Portfolio page
├── contact.html          Contact page
│
├── css/
│   ├── style.css         Main styles (layout, components, colors)
│   └── responsive.css     Media queries (desktop/laptop/tablet/mobile)
│
├── js/
│   └── script.js         Navbar, hamburger menu, counters, form validation,
│                          FAQ accordion, portfolio filter, scroll-to-top, etc.
│
├── images/               SVG illustrations & placeholder graphics
├── icons/                 (Font Awesome is loaded via CDN — no local icon files needed)
└── README.md
```

## 🚀 How To Run
1. Unzip the folder.
2. Open it in **VS Code** (or any editor).
3. Right-click `index.html` → **"Open with Live Server"** (recommended, install the
   *Live Server* extension if you don't have it), OR simply double-click `index.html`
   to open it directly in your browser.
4. Navigate using the navbar — Home, About, Services, Portfolio, Contact.

> The site uses Google Fonts and Font Awesome via CDN links, and an OpenStreetMap
> embed on the Contact page, so an active internet connection is needed the first
> time you view the site for those to load correctly.

## 🎨 Theme
- Primary: `#2563EB`
- Secondary: `#0F172A`
- Accent: `#38BDF8`
- Background: `#F8FAFC`
- Fonts: **Plus Jakarta Sans** (headings) + **Inter** (body)

## ✅ Features Implemented
- Fully responsive layout (1920px → 320px) with 5 breakpoints
- Sticky, glass-effect navbar with responsive hamburger menu
- Active navigation link highlighting
- Hero section with floating cards
- Why Choose Us, Services Preview, Statistics (animated counters)
- Testimonials, Call-To-Action, full footer with social icons
- About page: mission/vision/values, team, timeline, achievements
- Services page: services grid, pricing plans, FAQ accordion
- Portfolio page: category filter (All / Web / Mobile / UI-UX)
- Contact page: info cards, validated contact form, map embed, FAQ
- Scroll-to-top button, smooth scrolling, fade-in-on-scroll animations

## 🛠️ Customize
- Replace images in `/images` with your own photos (keep the same filenames,
  or update the `src` attributes in the HTML).
- Update company details (phone, email, address) in the footer and Contact page.
- Colors can be changed in one place: the `:root` variables at the top of
  `css/style.css`.

---
Built for **NexaTech Solutions**.
