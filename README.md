# Sanket Mali — Developer Portfolio

Production portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide Icons**.

## Features

- Editorial charcoal/violet/teal dark theme (default) with persistent light/dark theme switcher
- Sticky responsive navigation with active section indicator, smooth scrolling, and mobile drawer
- Interactive Developer Workspace CLI in the About section (`help`, `about`, `skills`, `projects`, `contact`, `clear`)
- Categorized technical skills distinguishing hands-on AWS (`EC2`, `S3`) from Solutions Architect coursework
- Prioritized project showcase with custom SVG system architecture diagrams, category filters (`All`, `AI/ML`, `Full-Stack`, `Backend`, `Other`), deep-linked project detail modal (`/projects/:id`), and honest repository/demo link states
- Chronological engineering journey, B.Tech CSBS education, LeetCode C++ achievements, and Udemy course completions with certificate lightbox
- Validated contact form with optional EmailJS delivery and direct `mailto:` fallback

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
npm run preview
```

## Environment Variables (Optional Contact Form Delivery)

Copy `.env.example` to `.env.local` and set your EmailJS credentials if you want direct browser submissions:

- `VITE_EMAILJS_SERVICE_ID`
- `VITE_EMAILJS_TEMPLATE_ID`
- `VITE_EMAILJS_PUBLIC_KEY`

When omitted, the form remains honest and guides visitors to the direct `mailto:sanketsmali27@gmail.com` fallback.

## Vercel Deployment

`vercel.json` is configured with SPA rewrites so direct refreshes on `/projects/:id` resolve to `/index.html`.
Deploy directly with Vercel Git integration or `vercel --prod` (Build Command: `npm run build`, Output Directory: `dist`).
