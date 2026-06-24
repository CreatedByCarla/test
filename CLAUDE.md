# The Big Bite

## What this is
Marketing website for "The Big Bite" — an AI-powered marketing agency
helping small businesses across the UK attract customers and generate
leads using AI tools, data, and automation.

Built and run by Carla, a freelance digital marketing consultant
(SEO/AEO specialist) based in Brighton, UK.

## Tech stack
- Next.js (App Router)
- Tailwind CSS
- Framer Motion for animation
- Deploy target: Vercel or Netlify

## Brand
- Strapline: "Small businesses. Mighty bites."
- Tone: bold, playful, confident, informal — never corporate jargon
- Colours:
  - Primary: #0F45BD (cobalt blue)
  - Background/text: #EEE8D6 (warm cream)
  - Accent: #FF8743 (tangerine)
- Fonts:
  - Headings: Bricolage Grotesque (bold/700)
  - Body: Lexend
- Visual style: hand-drawn, wobbly doodles (squiggles, dashed circles,
  spirals) scattered in dead space, especially on blue backgrounds.
  Gentle looping animation (float, wobble, slow spin) via Framer Motion.
  Not geometric/clean shapes — everything should feel sketched and organic.

## Site structure
- / (Home)
- /about
- /services (hub page, links to all below)
- /services/data-reporting-dashboards
- /services/paid-media
- /services/organic-social-optimisation
- /services/ai-search-growth
- /contact

## SEO/AEO requirements (important — no CMS, so this is all manual)
- Every page needs unique, descriptive title tags and meta descriptions
- Use proper semantic HTML (single h1 per page, logical heading hierarchy)
- Add JSON-LD schema markup: Organization on every page, Service schema
  on each service page
- Create sitemap.xml and robots.txt
- Service pages should be written to perform well in both traditional
  search AND AI/LLM-driven discovery (clear, direct answers to likely
  questions, well-structured content blocks)
- Optimise images (next/image, proper alt text)

## Rules
- Always explain what you're about to do before making file changes
- Keep components modular and reusable (e.g. a reusable Doodle component
  for the hand-drawn shapes)
- Mobile-first responsive design
