# Script Collective

Website for Script Collective AB, a creative studio in Göteborg (film, photo, campaigns, testimonials, graphics and web content) and the company behind storyset.io.

## Editing content

All copy, services, contact details and portfolio projects live in `app/data/site.ts`.

- **Add a project:** put an image or video in `public/work/` and add an entry to `projects`. Empty slots fill the grid until there are five.
- **Hero showreel:** put a video in `public/media/` and set `hero.video` (and optionally `hero.poster`).
- **Logos:** `public/brand/logo-2026-blue.png` and `logo-2026-white.png`.

Design tokens (navy `#0A2552`/`#0F3473`, beige `#F6F1E7`/`#F3EBDD`, Poppins) match the bokforing-app theme.

## Tech Stack

- **Next.js 16** - React framework
- **TypeScript** - Type-safe development
- **CSS Modules** - Scoped styling
- **Vercel** - Deployment platform

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Deployment

This project is configured for Vercel deployment. See [VERCEL_DEPLOYMENT.md](VERCEL_DEPLOYMENT.md) for detailed instructions.

### Quick Deploy

1. Push to GitHub
2. Import to Vercel
3. Deploy!

## Features

- Luxurious, minimalistic dark mode design
- Inspired by Framer, Linear, and Apple
- Responsive design (mobile & desktop)
- Custom minimalistic logo
- Contact modal with CEO information
- Access request form with Formspree integration
- Smooth animations and modern UI
- Black, white, and gold/beige color palette

## Form Setup

To receive access requests, set up Formspree:

1. Sign up at https://formspree.io
2. Create a new form and get your Form ID
3. Update `app/page.tsx` line 26 with your Form ID
4. Push changes

See [FORM_SETUP.md](FORM_SETUP.md) for more options.

## Customization

- Colors: Edit `app/page.module.css`
- Content: Edit `app/page.tsx`
- Global styles: Edit `app/globals.css`

## Author

CEO - Victor Haugaard  
victortomashaugaard@gmail.com

## License

© 2024 Script Collective. All rights reserved.
