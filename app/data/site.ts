// All editable site content lives here, so new work and copy changes
// don't require touching the layout code.

export const contact = {
  email: 'hello@scriptcollective.com',
  phone: '+46 76 018 27 28',
  phoneHref: 'tel:+46760182728',
  company: 'Script Collective AB',
  city: 'Göteborg, Sweden',
  orgNr: '559547-2647',
  // Formspree endpoint already used by the previous site.
  formEndpoint: 'https://formspree.io/f/xwlodjgb',
}

// Hero background. Drop a file in /public/media and set the path here.
// Leave as null to show the branded navy placeholder.
export const hero: { video: string | null; poster: string | null } = {
  video: '/media/showreel.mp4',
  poster: '/media/showreel-poster.jpg',
}

export type Service = {
  id: string
  title: string
  summary: string
  points: string[]
  // Background image for the service panel (any file in /public).
  image: string
}

export const services: Service[] = [
  {
    id: 'brand-films',
    image: '/work/darin-aftermovie-poster.jpg',
    title: 'Brand films',
    summary:
      'Short films that tell who you are and why it matters. From a 60–90 second brand film to a looping hero for your website.',
    points: ['Story & script', 'Hero loops for web', 'Colour grade & sound mix'],
  },
  {
    id: 'campaigns',
    image: '/work/polestar-wall-of-fame.jpg',
    title: 'Campaigns',
    summary:
      'One creative idea, built as a system: a master film plus cut-downs for ads, LinkedIn, events and sales.',
    points: ['Master 30–60 s', 'Cut-downs 6–15 s', '16:9 · 1:1 · 9:16'],
  },
  {
    id: 'photography',
    image: '/work/rgncy-club-cycling.jpg',
    title: 'Photography',
    summary:
      'People, places and products. A production day gives you an image bank you can use everywhere for a long time.',
    points: ['Office & field shoots', 'Retouch & selection', 'Delivered to your specs'],
  },
  {
    id: 'testimonials',
    image: '/work/netflix-a-couple-of-lies.jpg',
    title: 'Testimonials & interviews',
    summary:
      'Real customers and colleagues, filmed and edited so they sound like themselves. Reusable templates for every market.',
    points: ['Interview setup & sound', 'Templates your team can reuse', 'Language versions & subtitles'],
  },
  {
    id: 'graphics',
    image: '/work/polestar-gran-turismo.jpg',
    title: 'Graphics & motion',
    summary:
      'Titles, lower thirds, logo animations and motion graphics that follow your brand book.',
    points: ['Supers & name tags', 'Logo animation', 'Cut-out PNGs'],
  },
  {
    id: 'web-content',
    image: '/work/netflix-physical-100.jpg',
    title: 'Web content',
    summary:
      'Everything your website needs to feel alive: hero video, imagery and visual content, plus the software skills to put it in place.',
    points: ['Web-optimised loops', 'Image banks', 'Landing pages'],
  },
]

export const included = [
  { title: 'Pre-production', text: 'Planning, shot list and alignment before every shoot.' },
  { title: 'All equipment', text: 'Cinema cameras, cine lenses, gimbal, lighting and wireless audio.' },
  { title: 'Drone', text: 'Licensed drone pilot (A1/A3) for aerial footage.' },
  { title: 'Colour grading', text: 'One consistent look that matches your brand palette.' },
  { title: 'Sound mix & design', text: 'Clean audio, music selection and a mix for web and social.' },
  { title: 'Every format', text: '16:9, 1:1 and 9:16, plus a web-optimised loop for silent autoplay.' },
  { title: 'Two revision rounds', text: 'Included in every delivery, with consolidated feedback per round.' },
  { title: 'Data handling', text: 'Double backup throughout the project and archived project files.' },
]

export const process = [
  { title: 'Brief', text: 'We talk through what you need, who it is for and where it will be used.' },
  { title: 'Quote with a max price', text: 'You get a quote broken into parts, each with a maximum price. You only pay for time actually spent.' },
  { title: 'Production', text: 'We plan, shoot and edit. You see the first cut early and give feedback in two rounds.' },
  { title: 'Delivery', text: 'Final files in every format you need, ready for web, social, ads and events.' },
]

export type Project = {
  title: string
  client: string
  category: string
  year?: string
  // Path under /public, e.g. '/work/rolls-royce.jpg' or '/work/rolls-royce.mp4'
  media?: string
  // Still frame shown while a video card loads
  poster?: string
  href?: string
}

// Add finished work here. Empty slots below are shown as placeholders
// until there are at least five real projects.
export const projects: Project[] = [
  {
    title: 'Cullinan & Ghost',
    client: 'Rolls-Royce',
    category: 'Photo & film',
    media: '/work/rolls-royce.mp4',
    poster: '/work/rolls-royce-poster.jpg',
  },
  {
    title: 'Aftermovie',
    client: 'Darin',
    category: 'Event film',
    year: '2025',
    media: '/work/darin-aftermovie.mp4',
    poster: '/work/darin-aftermovie-poster.jpg',
  },
  {
    title: 'Wall of Fame',
    client: 'Polestar',
    category: 'Event film',
    media: '/work/polestar-wall-of-fame.jpg',
  },
  {
    title: 'A Couple of Lies',
    client: 'Netflix',
    category: 'Interview series',
    media: '/work/netflix-a-couple-of-lies.jpg',
  },
  {
    title: 'Physical 100 Sweden',
    client: 'Netflix',
    category: 'Contestant intros',
    media: '/work/netflix-physical-100.jpg',
  },
  {
    title: 'All Roads Lead Here',
    client: 'Polestar',
    category: 'Campaign film',
    media: '/work/polestar-all-roads.mp4',
    poster: '/work/polestar-all-roads-poster.jpg',
  },
  {
    title: 'Polestar × Gran Turismo',
    client: 'Polestar',
    category: 'Interview',
    media: '/work/polestar-gran-turismo.jpg',
  },
  {
    title: 'Brand film',
    client: 'Calma Tapas Bar',
    category: 'Restaurant',
    media: '/work/calma.mp4',
    poster: '/work/calma-poster.jpg',
  },
  {
    title: 'Studio session',
    client: 'rgncy.club',
    category: 'Photography',
    media: '/work/rgncy-club-cycling.jpg',
  },
  {
    title: 'Sokoine Primary School',
    client: 'Tanzania',
    category: 'Documentary',
    media: '/work/sokoine.jpg',
  },
]

// Vertical social reels, shown as a row under Selected work.
export const reels = {
  client: 'Rolls-Royce Motor Cars Berlin',
  title: 'Reels for social',
  items: [
    { title: 'Ghost at the Reichstag', media: '/work/reels/ghost-reichstag.mp4', poster: '/work/reels/ghost-reichstag.jpg' },
    { title: 'Phantom exterior', media: '/work/reels/phantom-exterior.mp4', poster: '/work/reels/phantom-exterior.jpg' },
    { title: 'Ghost, cinematic driving', media: '/work/reels/ghost-driving.mp4', poster: '/work/reels/ghost-driving.jpg' },
    { title: 'Cullinan, blue interior', media: '/work/reels/cullinan-blue-interior.mp4', poster: '/work/reels/cullinan-blue-interior.jpg' },
    { title: 'Autumn elegance', media: '/work/reels/ghost-autumn-elegance.mp4', poster: '/work/reels/ghost-autumn-elegance.jpg' },
    { title: 'Cullinan, autumn', media: '/work/reels/cullinan-autumn.mp4', poster: '/work/reels/cullinan-autumn.jpg' },
  ],
}

export const placeholderCategories = [
  'Brand film',
  'Photography',
  'Campaign',
  'Interview',
  'Motion graphics',
  'Web content',
]
