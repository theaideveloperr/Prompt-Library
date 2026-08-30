// data/prompts.ts
export type Prompt = {
  id: string;
  title: string;
  description: string;
  tool: "Cursor" | "v0" | "Claude Code" | "Bolt" | string;
  category:
    | "Landing Page"
    | "Dashboard"
    | "Portfolio"
    | "E-commerce"
    | "Game"
    | "Admin"
    | "Auth"
    | "Tooling"
    | string;
  promptText: string;
};

/**
 * Vibe-coding prompts library.
 * Each item contains a clear title, short description, tool, category and the full prompt text.
 */
export const prompts: Prompt[] = [
  {
    id: "lp-modern-cta",
    title: "Minimal marketing landing page with bold CTA",
    description:
      "Generate a fast, accessible landing page layout with hero, features list, pricing, and bold CTA optimized for conversions.",
    tool: "Cursor",
    category: "Landing Page",
    promptText:
      "You are a front-end developer. Build a minimal, high-conversion marketing landing page. Requirements:\n- Semantic HTML with accessibility (aria, landmarks)\n- Responsive mobile-first layout\n- Hero with headline, subheadline, primary CTA, and supporting image placeholder\n- 3-feature grid with icons and short descriptions\n- Pricing section with 3 tiers and a highlighted recommended plan\n- Footer with social links and small print\n- Provide Tailwind CSS classes and explain accessibility choices briefly. Focus on fast load and simple markup.",
  },
  {
    id: "dashboard-analytics-overview",
    title: "SaaS analytics dashboard overview",
    description:
      "Create a dashboard home with KPIs, trend charts, recent events, and a collapsible sidebar.",
    tool: "v0",
    category: "Dashboard",
    promptText:
      "Act as a UI engineer building a responsive analytics dashboard. Provide React + Tailwind code that includes:\n- Collapsible left sidebar with navigation icons\n- Topbar with search, user avatar menu\n- Four KPI cards (Revenue, MRR, New Users, Churn) with delta indicators\n- Main area with a large line chart and a small bar chart (use chart placeholders/components)\n- Recent activity feed and a compact table of latest customers\n- Use semantic markup and ensure keyboard navigation between main regions.",
  },
  {
    id: "portfolio-photographer",
    title: "Photographer portfolio site",
    description:
      "A striking portfolio with masonry gallery, project pages, and contact form optimized for imagery.",
    tool: "Claude Code",
    category: "Portfolio",
    promptText:
      "You're building a photographer portfolio. Create a performant gallery layout with lazy-loaded images, masonry style, hover captions, and individual project pages. Include:\n- Home with hero and select featured projects\n- Gallery with filters (weddings, editorial, commercial)\n- Project detail page with image slideshow and project description\n- Contact form integrated with a mock endpoint (client-side validation)\n- CSS using Tailwind utility classes and accessible image alt text patterns.",
  },
  {
    id: "ecom-product-grid",
    title: "E-commerce product grid & product detail",
    description:
      "Product listing with filters, quick add-to-cart, and product detail focus on conversion.",
    tool: "Bolt",
    category: "E-commerce",
    promptText:
      "Create a modern e-commerce product grid and product detail view. Requirements:\n- Product card with image, name, price, rating, and quick 'Add to cart' button\n- Server-friendly markup for product list (grid responsive across breakpoints)\n- Product detail page with gallery, price, variants, and sticky add-to-cart bar\n- Show progressive image loading techniques and accessibility notes\n- Use Tailwind and provide React components wired with minimal state for cart actions.",
  },
  {
    id: "game-landing-onepager",
    title: "Casual game launch one-pager",
    description:
      "An energetic single-page site for a casual mobile game: features, screenshots, press kit, and download CTAs.",
    tool: "Cursor",
    category: "Game",
    promptText:
      "You're designing a launch one-pager for a casual mobile game. Produce clean HTML + Tailwind with:\n- Animated hero with parallax background and download CTAs (App Store / Play Store badges)\n- Screenshot gallery with lightbox\n- 'Why play' section with bite-sized bullets\n- Press kit download link and FAQ accordion\n- Performance-friendly assets and reduced DOM for mobile\n- Include small JS for lightbox and animation hooks.",
  },
  {
    id: "admin-crud-interface",
    title: "Admin CRUD interface with filters",
    description:
      "A clean admin UI for managing resources with table, sorting, pagination and bulk actions.",
    tool: "v0",
    category: "Admin",
    promptText:
      "Build an admin CRUD interface in React + Tailwind. Include:\n- Topbar and responsive sidebar\n- Table with sort by column, client-side pagination, row selection for bulk actions\n- Modal for create/edit with client validation\n- Toast notifications for actions\n- Use accessible form markup and aria-live regions for notifications.",
  },
  {
    id: "auth-flow-lightweight",
    title: "Lightweight auth flow (signup/login/reset)",
    description:
      "A minimal, accessible auth flow with email sign-up, login, and password reset screens.",
    tool: "Claude Code",
    category: "Auth",
    promptText:
      "Create a lightweight authentication flow: sign-up, login, and password reset screens in React + Tailwind. Requirements:\n- Forms with proper label associations, server error handling hooks (mock), and client-side validation\n- Use semantic form elements and accessible error messaging\n- Keep layouts mobile-first and include a persistent 'Back to app' link\n- Add small hints for integrating with OAuth providers (placeholder buttons).",
  },
  {
    id: "landing-storytelling",
    title: "Long-form storytelling landing page",
    description:
      "A storytelling layout for product narratives with alternating image/text sections and inlined quotes.",
    tool: "Bolt",
    category: "Landing Page",
    promptText:
      "Design a long-form storytelling landing page. Provide HTML + Tailwind with:\n- Alternating two-column sections (image left/text right then reverse)\n- Pull quotes and highlighted callouts\n- Sticky progress indicator on the side for reading position\n- Clean typographic scale and readable line length\n- Minimal JS for progress indicator and scroll-to-anchor.",
  },
  {
    id: "component-library-docs",
    title: "Component library docs site",
    description:
      "Developer-facing docs with examples, playground, props table, and theming guide.",
    tool: "v0",
    category: "Tooling",
    promptText:
      "You're building documentation for a React component library. Provide a docs layout with:\n- Sidebar navigation, search, live playground for each component, and a prop table\n- Theming section demonstrating CSS variables and Tailwind tokens\n- Usage examples (JSX) and copyable snippets\n- Accessibility notes per component and keyboard interactions.\nReturn components and sample MDX-style pages.",
  },
  {
    id: "microinteraction-buttons",
    title: "Buttons with delightful microinteractions",
    description:
      "Design a set of buttons with subtle hover/focus/press animations and performance tips.",
    tool: "Claude Code",
    category: "Tooling",
    promptText:
      "Create a collection of button components focusing on microinteractions. For each button variant (primary, secondary, ghost, icon) provide:\n- Tailwind classes for hover, focus-visible, active states\n- Reduced-motion friendly styles\n- Small JS for ripple or press feedback (optional)\n- Accessibility: focus ring, aria-pressed where relevant\n- Export pattern usable in a design system.",
  },
  {
    id: "landing-saas-pricing",
    title: "SaaS pricing & plan comparison",
    description:
      "A pricing section with visually clear comparison between plans and FAQ.",
    tool: "Cursor",
    category: "Landing Page",
    promptText:
      "Design a SaaS pricing component with plan comparison. Include:\n- 3 plans with feature matrix, clear recommended plan highlight\n- Monthly vs annual toggle UI (animated)\n- FAQ accordion below pricing\n- CSS grid for the matrix and responsive stacking on small screens\n- Accessibility for toggle and matrix (table semantics or aria attributes).",
  },
  {
    id: "onboarding-wizard",
    title: "Product onboarding wizard",
    description:
      "A step-by-step onboarding flow that collects preferences and shows progress.",
    tool: "v0",
    category: "Dashboard",
    promptText:
      "Build a multi-step onboarding wizard using React. Features:\n- Stepper showing progress and step labels\n- Each step validates inputs before advancing\n- Save progress in localStorage and show resume option\n- Review screen summarizing selections before finish\n- Prefer accessibility and touch friendliness.",
  },
  {
    id: "blog-layout-focused-reading",
    title: "Readable blog/article layout",
    description:
      "An editorial article layout emphasizing readability with typographic scale, image captions, and code blocks.",
    tool: "Claude Code",
    category: "Landing Page",
    promptText:
      "Create an editorial article template focusing on readability. Include:\n- Typographic rhythm (font sizes, line-height) optimized for long-form\n- Image figure/caption treatment\n- Inline code and code block styling with copy button\n- Table of contents on large screens and collapsible on mobile\n- Accessibility: skip links, landmark roles.",
  },
  {
    id: "marketplace-vendor-dashboard",
    title: "Marketplace vendor dashboard",
    description:
      "Vendor-facing dashboard with sales overview, product management, and payout settings.",
    tool: "Bolt",
    category: "Dashboard",
    promptText:
      "Build a vendor dashboard for a marketplace. Provide React components for:\n- Sales overview (charts + totals)\n- Product manager (list, create, deactivate)\n- Payout settings with verification status\n- Notification center for orders and support messages\n- Use Tailwind and ensure mobile-first layout.",
  },
  {
    id: "checkout-flow-minimal",
    title: "Minimal, fast checkout flow",
    description:
      "A compact, single-page checkout with address, shipping, payment (mock) and order summary.",
    tool: "Cursor",
    category: "E-commerce",
    promptText:
      "Design a single-page checkout optimized for speed and clarity. Include:\n- Order summary section with editable line items\n- Address form with autofill-friendly fields\n- Shipping options with price deltas\n- Payment form stub with tokenization notes\n- Provide accessible error handling and place order button states.",
  },
  {
    id: "interactive-resume",
    title: "Interactive developer resume",
    description:
      "A compact single-page resume with skill bars, project cards, and downloadable PDF button.",
    tool: "v0",
    category: "Portfolio",
    promptText:
      "Create an interactive developer resume site: hero with name and role, animated skill bars, project cards with brief descriptions and links, and 'Download PDF' button that produces print styles. Use Tailwind and ensure print-friendly CSS.",
  },
];
