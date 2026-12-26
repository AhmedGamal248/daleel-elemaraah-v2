# Dalel Al Emarah — Engineering Portfolio Website

A modern, responsive company portfolio website for an engineering consultancy firm. Built with React 19, Vite, CSS Modules, Framer Motion, and React Router.

## Features

- **7 pages**: Home, About, Services, Projects, Project Details, Team, Contact
- **Reusable components**: Navbar, Footer, SectionTitle, ServiceCard, ProjectCard, TeamCard, Button, StatsSection
- **Sample data** in `/src/data` for easy content customization
- **Category filtering** on the Projects page
- **Subtle animations** with Framer Motion (fade-in, slide-up)
- **Mobile-first responsive design**
- **Sticky navbar** with mobile hamburger menu

## Tech Stack

| Technology | Purpose |
|---|---|
| React 19 | UI framework |
| Vite | Build tool & dev server |
| React Router | Client-side routing |
| CSS Modules | Component-scoped styling |
| Framer Motion | Page & scroll animations |
| Lucide React | Icons |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or later
- npm (comes with Node.js)

### Installation

```bash
# Navigate to the project directory
cd engineering-portfolio

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
npm run preview
```

The production build will be output to the `dist/` folder.

### Contact Form

The contact form uses [Web3Forms](https://web3forms.com/) with client-side validation from React Hook Form and Yup. Create an Access Key for the company inbox, then set it in `.env.local`:

```env
VITE_WEB3FORMS_ACCESS_KEY=your_web3forms_access_key
```

The Access Key is tied to the recipient email configured in Web3Forms. For Vercel deployments, add `VITE_WEB3FORMS_ACCESS_KEY` to the project's Environment Variables for each deployment environment. Vite embeds `VITE_` variables in the client bundle; use a Web3Forms Access Key intended for browser use and restrict its allowed domain in Web3Forms when available.

## Project Structure

```
engineering-portfolio/
├── public/
├── src/
│   ├── components/
│   │   ├── animations/
│   │   │   └── FadeIn.jsx
│   │   ├── layout/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── Layout.jsx
│   │   └── ui/
│   │       ├── Button.jsx
│   │       ├── SectionTitle.jsx
│   │       ├── ServiceCard.jsx
│   │       ├── ProjectCard.jsx
│   │       ├── TeamCard.jsx
│   │       └── StatsSection.jsx
│   ├── data/
│   │   ├── company.js      # Company info, stats, about content
│   │   ├── services.js     # Service listings
│   │   ├── projects.js     # Project portfolio
│   │   └── team.js         # Team members
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Services.jsx
│   │   ├── Projects.jsx
│   │   ├── ProjectDetails.jsx
│   │   ├── Team.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## Customizing Content

All sample content lives in the `/src/data` folder. Edit these files to replace placeholder content with your real company information:

- **`company.js`** — Company name, contact details, stats, about story, vision, mission, values, timeline
- **`services.js`** — Service titles, descriptions, features, and images
- **`projects.js`** — Project portfolio entries with categories, images, and details
- **`team.js`** — Team member names, positions, bios, and photos

### Color Palette

Colors are defined in `src/index.css` using CSS custom properties:

| Token | Hex | Usage |
|---|---|---|
| `primary` | `#780E22` | Headers, navbar, primary buttons |
| `secondary` | `#780E22` | Links, accents, secondary buttons |
| `accent` | `#F4B400` | Highlights, badges, CTAs |
| `background` | `#F8FAFC` | Page background |
| `text` | `#1F2937` | Body text |

Page and reusable component styles are scoped in their corresponding `*.module.css` files.

## Pages Overview

| Route | Page |
|---|---|
| `/` | Home — Hero, about preview, services, featured projects, stats, CTA |
| `/about` | Company story, vision, mission, values, timeline |
| `/services` | Detailed service cards with features |
| `/projects` | Filterable project gallery |
| `/projects/:id` | Individual project details with gallery |
| `/team` | Team member grid |
| `/contact` | Contact form, company info, map |

## License

This project is provided as a starter template. Customize freely for your organization.
