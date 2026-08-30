const PROMPTS = [
  {
    id: 1,
    title: "SaaS Landing Page — Bold & Minimal",
    description: "A conversion-focused landing page with a strong hero, pricing table, and social proof section.",
    tool: "v0",
    category: "Landing Page",
    text: `Build a SaaS landing page for a project-management tool called "Flowbase".

Sections needed, in order:
1. Sticky nav with logo, links (Features, Pricing, Docs), and a "Start free" button.
2. Hero: bold headline, one-line subhead, primary + secondary CTA buttons, and a product screenshot mockup on the right.
3. Logo strip of 5-6 fictional company names as social proof.
4. Feature grid: 3 columns, each with an icon, short title, and 1-sentence description.
5. Pricing: 3 tiers (Starter, Team, Enterprise) with a highlighted "most popular" middle tier.
6. Testimonial section with 2 quotes, avatar, name, and role.
7. Footer with columns for Product, Company, Legal, and social icons.

Style: clean, minimal, generous whitespace, one accent color, rounded-xl cards, subtle shadows. Fully responsive. Use placeholder copy that sounds like a real B2B SaaS product, not lorem ipsum.`
  },
  {
    id: 2,
    title: "Analytics Dashboard UI",
    description: "A dark-mode admin dashboard with charts, a data table, and a sidebar nav.",
    tool: "Cursor",
    category: "Dashboard",
    text: `Create a dark-mode analytics dashboard page.

Layout: fixed left sidebar (nav items: Overview, Customers, Revenue, Settings) and a main content area.

Main content should include:
- A top row of 4 stat cards (Revenue, Active Users, Churn Rate, MRR Growth) each with a number, label, and a small trend indicator (up/down %).
- A large line chart showing revenue over the last 12 months.
- A donut chart showing traffic sources.
- A data table below listing recent transactions with columns: Customer, Amount, Status (badge), Date.

Use a dark background (#0B0E14), light text, and one accent color for charts and highlights. Table rows should have hover states. Make the stat cards and charts responsive down to tablet width, stacking on mobile. Use realistic placeholder data, not "Lorem 123".`
  },
  {
    id: 3,
    title: "Personal Portfolio — Developer",
    description: "A one-page developer portfolio with projects, skills, and a contact section.",
    tool: "Claude Code",
    category: "Portfolio",
    text: `Build a one-page personal portfolio site for a full-stack developer.

Sections:
1. Hero: name, short tagline (e.g. "I build fast, reliable web apps"), and links to GitHub/LinkedIn/email.
2. About: 2-3 sentence bio in first person.
3. Projects: grid of 4 project cards, each with a title, one-line description, tech-stack tags, and a "View project" link.
4. Skills: grouped tag list (Frontend, Backend, Tools) shown as pill badges.
5. Contact: simple section with an email link and social icons, no contact form.

Design: modern, slightly playful but professional, one bold accent color, good typography hierarchy, smooth scroll between sections, subtle fade-in animation on scroll for each section. Fully responsive, and make sure text stays readable on small screens.

Do not add a blog section or a testimonials section — keep it to exactly the sections listed above.`
  },
  {
    id: 4,
    title: "E-commerce Product Page",
    description: "A product detail page with image gallery, variant selector, and add-to-cart flow.",
    tool: "Bolt",
    category: "E-commerce",
    text: `Build a product detail page for an online sneaker store.

Include:
- Left side: image gallery with a large main image and 4 thumbnail images below it that swap the main image on click.
- Right side: product title, price, star rating with review count, a color swatch selector, a size selector (grid of sizes, out-of-stock sizes shown disabled), quantity stepper, and an "Add to cart" button that shows a brief confirmation state when clicked.
- Below that: an expandable "Details" and "Shipping & Returns" accordion.
- Bottom: a "You might also like" row of 4 related product cards (image, name, price).

Style: clean e-commerce aesthetic, plenty of white space, one accent color for the CTA button and price, subtle hover states on swatches and thumbnails. Fully responsive — on mobile, image gallery and details should stack vertically. Use placeholder product data that feels like a real sneaker listing.`
  },
  {
    id: 5,
    title: "2D Platformer Starter — Canvas",
    description: "A playable browser platformer with a controllable character, gravity, and platforms.",
    tool: "Claude Code",
    category: "Game",
    text: `Build a simple 2D platformer game using HTML5 Canvas and vanilla JavaScript (no external game engine).

Requirements:
- A player character rendered as a colored rectangle, controllable with arrow keys or WASD (left/right movement, spacebar or up to jump).
- Gravity so the player falls when not on a platform, and lands correctly on platform tops.
- At least 5 static platforms of varying width and height positioned across the level.
- Camera should NOT scroll — keep the whole level visible in a single fixed-size canvas (e.g. 800x500).
- A simple score counter that increases when the player collects coins (small yellow circles placed on some platforms).
- A "You win!" message when all coins are collected.
- Smooth 60fps game loop using requestAnimationFrame, with proper collision detection between player and platforms/coins.

Keep it to a single HTML file with inline JS for simplicity. Include basic instructions text above the canvas explaining the controls.`
  },
  {
    id: 6,
    title: "Recipe Sharing App UI",
    description: "A mobile-first recipe app screen with a card feed, search, and a recipe detail view.",
    tool: "Lovable",
    category: "Mobile App",
    text: `Design a mobile-first recipe discovery app with two screens.

Screen 1 — Feed:
- Top search bar with a filter icon.
- Horizontal scrollable category chips (Breakfast, Lunch, Dinner, Dessert, Vegan).
- Vertical feed of recipe cards, each with a photo, title, cook time, and a small chef avatar + name.
- Bottom tab bar with icons for Home, Search, Saved, Profile.

Screen 2 — Recipe detail (opens when a card is tapped):
- Large header image with the recipe title overlaid.
- Row of stats: prep time, cook time, servings.
- Ingredients list with checkboxes.
- Numbered step-by-step instructions.
- A floating "Start cooking" button pinned to the bottom.

Style: warm, appetizing color palette, rounded cards, soft shadows, mobile-first at 375px width but should degrade gracefully on desktop as a centered mobile-width column. Use realistic recipe placeholder content, not generic lorem ipsum.`
  },
  {
    id: 7,
    title: "Kanban Task Board",
    description: "A drag-and-drop kanban board with columns, cards, and the ability to add new tasks.",
    tool: "Cursor",
    category: "Dashboard",
    text: `Build a Kanban-style task board web app.

Features:
- Three columns: "To Do", "In Progress", "Done".
- Each column has an "+ Add task" input at the top that adds a new card to that column on Enter.
- Cards are draggable between columns (implement drag-and-drop using native HTML5 drag events or a lightweight approach — no heavy external library).
- Each card shows a task title, an optional short description, and a small colored label/tag (e.g. Bug, Feature, Design) that the user can pick from a dropdown when creating the task.
- Cards can be deleted via a small "x" that appears on hover.
- Column headers show a live count of cards in that column.

Persist the board state in memory (component state) — no backend or localStorage required. Clean, minimal UI, one accent color, card shadows, smooth drag feedback (card should visually lift while dragging). Fully responsive, with columns stacking vertically on narrow screens.`
  },
  {
    id: 8,
    title: "Newsletter Signup — Split Screen",
    description: "A high-conversion signup page with a split-screen layout and an email capture form.",
    tool: "v0",
    category: "Landing Page",
    text: `Build a newsletter signup landing page with a split-screen layout.

Left half: bold headline about the newsletter's value proposition, 2-3 supporting bullet points with checkmark icons, and an email input + "Subscribe" button with inline validation (show an error state for invalid email format, and a success state after submit — no real backend needed, just simulate it).

Right half: a large illustrative visual area (use a solid gradient or abstract shapes, not a real image) that reinforces the newsletter's theme (e.g. tech/AI news digest).

Below the fold: a small section showing 3 sample past-issue thumbnails with titles, and a one-line testimonial from a reader.

Style: confident, modern, one strong accent color, clear visual hierarchy, no clutter. On mobile, stack the split screen vertically with the visual on top. Write real-sounding newsletter copy (name it something like "The Weekly Byte").`
  },
  {
    id: 9,
    title: "Habit Tracker App",
    description: "A daily habit-tracking app with a calendar grid, streak counter, and add-habit flow.",
    tool: "Claude Code",
    category: "Mobile App",
    text: `Build a habit tracker web app, mobile-first layout.

Core features:
- A list of habits the user is tracking, each shown as a row with the habit name, a current streak count (e.g. "🔥 12 days"), and a horizontal grid of the last 30 days showing filled/empty squares for completed/missed days.
- Tapping today's square for a habit toggles it complete/incomplete and updates the streak.
- A "+ New habit" button that opens a simple form (habit name + optional emoji icon picker) and adds it to the list.
- A small stats summary at the top: total habits, longest current streak, completion rate this week.

Store data in-memory (component state) for this version — no backend needed. Design should feel calm and motivating: soft colors, a satisfying visual "fill" animation when a day is marked complete, generous spacing. Fully responsive but optimized for mobile width first.`
  },
  {
    id: 10,
    title: "Restaurant Website — Single Page",
    description: "A warm, inviting single-page site for a restaurant with menu, hours, and reservation CTA.",
    tool: "Bolt",
    category: "Landing Page",
    text: `Build a single-page website for a fictional Italian restaurant called "Norma".

Sections:
1. Full-height hero with restaurant name, a short tagline, and a "Reserve a table" button, over a warm background (gradient or textured pattern, no real photo needed).
2. About: short story about the restaurant (2-3 sentences), with an accent image placeholder beside the text.
3. Menu preview: 3 categories (Antipasti, Pasta, Dolci) each showing 3 dishes with name, short description, and price.
4. Hours & location: simple table of opening hours plus an address and a map placeholder block.
5. Footer with social links and a newsletter signup input.

Style: warm, elegant, editorial feel — serif display font for headings, generous whitespace, a deep terracotta or olive accent color, subtle dividers between sections. Fully responsive. Write real Italian-restaurant-style menu copy, not placeholder text.`
  },
  {
    id: 11,
    title: "Pomodoro Focus Timer",
    description: "A distraction-free pomodoro timer with work/break cycles and a session counter.",
    tool: "Cursor",
    category: "Utility",
    text: `Build a Pomodoro focus timer as a single-page app.

Requirements:
- A large circular progress ring showing time remaining, with the time displayed as MM:SS in the center.
- Start, pause, and reset buttons.
- Default cycle: 25 min work → 5 min short break → repeat, with a 15 min long break every 4th cycle.
- A label showing the current mode ("Focus", "Short Break", "Long Break").
- A session counter showing how many focus sessions have been completed today.
- Play a short notification sound (or at minimum flash the tab title) when a session ends.
- Settings icon that opens a small panel to customize the work/break durations.

Design: calm, minimal, centered layout, one accent color that shifts subtly between focus and break modes (e.g. warm for focus, cool for break). No sign-up, no backend — everything runs client-side in a single session.`
  },
  {
    id: 12,
    title: "Job Board Listing Page",
    description: "A searchable job listing page with filters and expandable job cards.",
    tool: "v0",
    category: "Dashboard",
    text: `Build a job board listing page.

Layout:
- Top bar with a search input (job title/keyword) and a location input, plus a "Search" button.
- Left sidebar filters: Job Type (Full-time, Part-time, Contract, Remote) as checkboxes, and a Salary Range slider.
- Main area: a vertical list of job cards, each showing company logo placeholder, job title, company name, location, salary range, job type badge, and "posted X days ago".
- Clicking a card expands it inline (or opens a side panel) showing the full job description, requirements list, and an "Apply now" button.

Filtering and search should actually filter the visible job list (client-side, using an in-memory array of ~10 sample job postings). Clean, professional style, one accent color, clear typography hierarchy. Responsive: filters should collapse into a toggleable drawer on mobile.`
  },
  {
    id: 13,
    title: "Event Landing Page — Conference",
    description: "A hype-building landing page for a tech conference with speakers, schedule, and tickets.",
    tool: "Lovable",
    category: "Landing Page",
    text: `Build a landing page for a fictional tech conference called "Build Summit 2026".

Sections:
1. Hero: conference name, dates, city, and a prominent "Get tickets" button, with a countdown timer to the event date.
2. Speakers: grid of 6 speaker cards with photo placeholder, name, title/company, and a one-line topic.
3. Schedule: a simple tabbed view for Day 1 / Day 2, each listing 4-5 session time slots with talk title and speaker name.
4. Tickets: 3 pricing tiers (Early Bird, Standard, VIP) as cards with what's included.
5. FAQ: 4-5 expandable questions.
6. Footer with sponsor logo placeholders and social links.

Style: high-energy, modern tech-conference aesthetic — bold display type, a vivid accent color, dark or high-contrast sections mixed with light ones for visual rhythm. Fully responsive, with the schedule tabs turning into a stacked accordion on mobile.`
  },
  {
    id: 14,
    title: "Budget Tracker Dashboard",
    description: "A personal finance dashboard showing spending by category, monthly trend, and recent transactions.",
    tool: "Claude Code",
    category: "Dashboard",
    text: `Build a personal budget tracking dashboard.

Include:
- A summary row at the top: Total Balance, Monthly Income, Monthly Spending, each as a stat card.
- A pie or donut chart breaking down spending by category (Food, Transport, Rent, Entertainment, Other).
- A bar chart showing spending over the last 6 months.
- A "Recent Transactions" list showing merchant name, category tag, amount (red for expenses, green for income), and date.
- A "+ Add transaction" button opening a small form (merchant, amount, category, income/expense toggle, date) that updates the charts and list live when submitted.

Use in-memory state seeded with ~15 realistic sample transactions. Design: trustworthy and clean, neutral background with one accent color used for positive values and a distinct color for negative/expense values. Fully responsive, charts should resize or stack on mobile.`
  },
  {
    id: 15,
    title: "AI Chat Interface Mockup",
    description: "A ChatGPT-style chat UI with a sidebar of conversations and a message thread.",
    tool: "Cursor",
    category: "Utility",
    text: `Build a chat interface UI similar to modern AI chat apps.

Layout:
- Left sidebar: "+ New chat" button at top, followed by a list of past conversation titles (use ~6 sample titles), with the active conversation highlighted.
- Main area: a scrollable message thread showing alternating user and assistant messages, each with a small avatar and appropriately aligned/styled bubble (user messages right-aligned, assistant left-aligned, or a full-width alternating style — your choice, but be consistent).
- A message input pinned to the bottom with a text area that grows with content and a send button (disabled when the input is empty).
- When the user sends a message, simulate an assistant reply appearing after a short delay with a typing indicator (three animated dots) before the reply text appears.

Seed the active conversation with 4-5 example back-and-forth messages about a coding topic. Style: clean, modern, dark-mode friendly (support both light and dark via a toggle if straightforward, otherwise pick one), readable message typography, smooth scroll-to-bottom on new messages. Fully responsive — sidebar should collapse into a hamburger-triggered drawer on mobile.`
  },
  {
    id: 16,
    title: "Real Estate Listings Map View",
    description: "A property search page combining a listings grid with a map showing pin locations.",
    tool: "Bolt",
    category: "Dashboard",
    text: `Build a real estate listings page with a split layout: listings grid on the left, a map placeholder on the right.

Left side:
- Filter bar at top: price range, bedrooms, property type dropdown.
- Grid of property cards below, each with a photo placeholder, price, address, and bed/bath/sqft stats row.
- Hovering a card should visually highlight a corresponding pin on the map (map can be a static illustrative placeholder with a few absolutely-positioned pin markers — no real map API integration needed).

Right side:
- A large map placeholder area (styled block is fine) with 6-8 pin markers positioned at different points, each showing a small price label when hovered.

Style: clean, trustworthy real-estate aesthetic, one accent color for CTAs and active states, clear card hierarchy. On mobile, stack the map above or below the listings (map can be togglable via a "Map view" / "List view" switch). Use realistic-sounding property placeholder data.`
  }
];
