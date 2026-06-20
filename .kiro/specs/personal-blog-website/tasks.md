# Tasks: Personal Blog Website - "Curious Mind"

## Task 1: Project Setup & Configuration

- [x] 1.1 Next.js 14+ project initialize করুন TypeScript, Tailwind CSS, এবং App Router সহ
- [x] 1.2 Tailwind CSS configuration-এ dark theme colors define করুন (primary: #8B5CF6, background: #0F172A, surface: #1E293B, text: #F8FAFC, muted: #94A3B8)
- [x] 1.3 Global CSS file-এ base styles, font imports (Inter), এবং custom utility classes add করুন
- [x] 1.4 Site configuration file (lib/config.ts) তৈরি করুন সব site metadata সহ
- [x] 1.5 Project dependencies install করুন: lucide-react, framer-motion, next-mdx-remote, gray-matter, reading-time, clsx, tailwind-merge
- [x] 1.6 TypeScript interfaces/types file (lib/types.ts) তৈরি করুন Article, Category, SiteConfig, etc. types define করে

## Task 2: Layout Components (Header & Footer)

- [x] 2.1 Root layout component (app/layout.tsx) তৈরি করুন Header ও Footer wrap করে
- [x] 2.2 Header component তৈরি করুন - logo (atom icon + "Curious Mind" + subtitle), navigation links, এবং purple "Subscribe" button সহ
- [x] 2.3 Mobile navigation drawer component তৈরি করুন - hamburger menu icon, slide-out drawer, close button সহ
- [x] 2.4 Header-এ active page highlighting implement করুন (current route-এর link highlight)
- [x] 2.5 Header sticky behavior implement করুন (scroll-এ visible থাকবে)
- [x] 2.6 Footer component তৈরি করুন - logo, copyright text, legal links (Privacy Policy, Terms of Use, Sitemap), social icons (Twitter, GitHub, LinkedIn, Email) সহ

## Task 3: Hero Section

- [x] 3.1 HeroSection component তৈরি করুন split layout-এ (left: text, right: image)
- [x] 3.2 "WELCOME TO MY BLOG" label, main heading ("Exploring Ideas. Understanding the Future." - "Future." purple gradient), এবং description text implement করুন
- [x] 3.3 CTA buttons implement করুন - "Latest Articles →" (purple filled, links to /articles) এবং "About Me" (outline style, links to /about)
- [x] 3.4 Left sidebar pagination dots (01, 02, 03) implement করুন
- [x] 3.5 Hero image (space/earth) placement implement করুন right side-এ
- [x] 3.6 Hero section entrance animations implement করুন (text slide-in from left, image slide-in from right, framer-motion ব্যবহার করে)
- [x] 3.7 Hero section responsive behavior implement করুন (mobile-এ stacked layout)

## Task 4: Featured Articles Section

- [x] 4.1 FeaturedArticles section component তৈরি করুন section header ("FEATURED ARTICLES" label, "Latest from the Lab" heading - "Lab" purple, "View all articles →" link) সহ
- [x] 4.2 ArticleCard component তৈরি করুন - cover image, category badge (colored), title, description, date, read time সহ
- [x] 4.3 3-column grid layout implement করুন (desktop: 3 cols, tablet: 2 cols, mobile: 1 col)
- [x] 4.4 Article card hover effects implement করুন (translateY -4px lift, shadow increase)
- [x] 4.5 Category color-coded badges implement করুন (Physics: blue, AI & Robotics: green, Astronomy: orange)
- [x] 4.6 Sample featured articles data তৈরি করুন (3টি articles: Quantum Internet, AI Creativity, New Exoplanets)

## Task 5: Browse Topics Section

- [x] 5.1 BrowseTopics section component তৈরি করুন section header ("BROWSE TOPICS", "Explore by Category") সহ
- [x] 5.2 Category item component তৈরি করুন - icon, name, article count সহ
- [x] 5.3 6টি category data define করুন: Physics (atom, 12), AI & Robotics (robot, 15), Space (rocket, 10), Biotechnology (DNA, 8), Programming (code, 18), Sustainability (leaf, 9)
- [x] 5.4 Responsive grid layout implement করুন (desktop: 6 cols, tablet: 3 cols, mobile: 2 cols)
- [x] 5.5 Category item hover effects implement করুন (purple accent highlight)
- [x] 5.6 Category items-এ click navigation implement করুন (/categories/[slug] route-এ)

## Task 6: Newsletter Section

- [x] 6.1 NewsletterSection component তৈরি করুন purple gradient background ও space imagery সহ
- [x] 6.2 "STAY CURIOUS 🚀" label, "Get new insights in your inbox" heading, এবং description text implement করুন
- [x] 6.3 Email subscription form implement করুন (email input field + "Subscribe" button)
- [x] 6.4 Client-side email validation implement করুন (invalid format-এ error message)
- [x] 6.5 Form submission states implement করুন (idle, loading, success, error)
- [x] 6.6 Newsletter API route (app/api/subscribe/route.ts) তৈরি করুন email validation ও storage logic সহ

## Task 7: Content System (MDX Articles)

- [x] 7.1 MDX content parsing utility (lib/articles.ts) তৈরি করুন - getAllArticles, getArticleBySlug, getFeaturedArticles functions সহ
- [x] 7.2 Reading time calculation utility implement করুন (200 words/minute average)
- [x] 7.3 Sample MDX article files তৈরি করুন frontmatter (title, description, category, date, coverImage, featured) সহ
- [x] 7.4 Category data utility (lib/categories.ts) তৈরি করুন - getAllCategories, getCategoryBySlug, getArticlesByCategory functions সহ
- [x] 7.5 Article slug generation ও validation utility implement করুন

## Task 8: Article Pages

- [x] 8.1 Articles listing page (app/articles/page.tsx) তৈরি করুন সব articles card grid-এ
- [x] 8.2 Individual article page (app/articles/[slug]/page.tsx) তৈরি করুন full content render সহ
- [x] 8.3 Article page layout implement করুন - title, category badge, date, reading time, cover image, MDX content
- [x] 8.4 Static generation (generateStaticParams) implement করুন article pages-এর জন্য
- [x] 8.5 Article not found (404) handling implement করুন invalid slugs-এর জন্য

## Task 9: Category Pages

- [x] 9.1 Categories listing page (app/categories/page.tsx) তৈরি করুন সব categories display সহ
- [x] 9.2 Individual category page (app/categories/[slug]/page.tsx) তৈরি করুন ওই category-র articles display সহ
- [x] 9.3 Category page header implement করুন - category icon, name, description, article count সহ
- [x] 9.4 Static generation implement করুন category pages-এর জন্য

## Task 10: Additional Pages

- [x] 10.1 About Me page (app/about/page.tsx) তৈরি করুন author info, bio, এবং interests সহ
- [x] 10.2 Projects page (app/projects/page.tsx) তৈরি করুন project showcases সহ
- [x] 10.3 Contact page (app/contact/page.tsx) তৈরি করুন contact form বা contact information সহ

## Task 11: Animations & Transitions

- [x] 11.1 Scroll reveal animations implement করুন (sections fade-up on scroll, framer-motion InView)
- [x] 11.2 Page transition animations implement করুন (smooth fade between pages)
- [x] 11.3 Staggered animations implement করুন (article cards, category items sequentially appear)
- [x] 11.4 prefers-reduced-motion media query respect করুন (animations disable যদি user prefer করেন)

## Task 12: Performance & SEO Optimization

- [x] 12.1 Next.js Image component ব্যবহার করে image optimization implement করুন (lazy loading, proper sizing)
- [x] 12.2 Font optimization implement করুন (next/font দিয়ে Inter font preload)
- [x] 12.3 SEO metadata implement করুন প্রতিটি page-এর জন্য (generateMetadata function - unique title, description)
- [x] 12.4 Open Graph ও Twitter card meta tags implement করুন article pages-এ
- [x] 12.5 Sitemap generation implement করুন (app/sitemap.ts)
- [x] 12.6 Proper semantic HTML structure ensure করুন (nav, main, article, section, footer tags)

## Task 13: Accessibility

- [x] 13.1 সব interactive elements-এ keyboard navigation support implement করুন
- [x] 13.2 সব images-এ meaningful alt text add করুন
- [x] 13.3 Form elements-এ proper labels ও aria attributes add করুন
- [x] 13.4 Focus states implement করুন (purple outline on focus-visible)
- [x] 13.5 Color contrast verification করুন (WCAG AA 4.5:1 ratio ensure)
- [x] 13.6 Skip-to-content link implement করুন keyboard users-এর জন্য

## Task 14: Shared UI Components

- [x] 14.1 Button component তৈরি করুন (variants: filled/primary, outline, ghost; sizes: sm, md, lg)
- [x] 14.2 Input component তৈরি করুন (email input styling, error state, focus state)
- [x] 14.3 Badge/Tag component তৈরি করুন (category tags - custom colors support)
- [x] 14.4 SectionHeader component তৈরি করুন (label + heading + optional highlighted word pattern)
- [x] 14.5 Card component তৈরি করুন (dark background, rounded corners, hover animation base)
