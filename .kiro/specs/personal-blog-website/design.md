# Design Document: Personal Blog Website - "Curious Mind"

## Overview

"Curious Mind - Science & Technology" হলো একটি পার্সোনাল ব্লগিং ওয়েবসাইট যা বিজ্ঞান ও প্রযুক্তি বিষয়ক কন্টেন্ট প্রদর্শনের জন্য ডিজাইন করা হয়েছে। ওয়েবসাইটটি একটি ডার্ক থিম (deep navy/dark blue background) ব্যবহার করবে, purple/violet accent colors সহ আধুনিক ও clean typography-তে তৈরি হবে।

এই প্রজেক্টে Next.js (App Router) ফ্রেমওয়ার্ক ব্যবহার করা হবে Tailwind CSS দিয়ে স্টাইলিং, TypeScript দিয়ে type safety নিশ্চিত করা হবে। সাইটটি fully responsive, mobile-friendly এবং smooth animations ও transitions সহ তৈরি হবে। কন্টেন্ট ম্যানেজমেন্টের জন্য MDX/Markdown ফাইল ব্যবহার করা হবে static site generation (SSG) এর মাধ্যমে।

## Architecture

```mermaid
graph TD
    subgraph "Frontend - Next.js App"
        A[Layout Component] --> B[Header/Navigation]
        A --> C[Page Components]
        A --> D[Footer]
        
        C --> E[Home Page]
        C --> F[Articles Page]
        C --> G[Categories Page]
        C --> H[About Page]
        C --> I[Projects Page]
        C --> J[Contact Page]
        
        E --> E1[Hero Section]
        E --> E2[Featured Articles Section]
        E --> E3[Browse Topics Section]
        E --> E4[Newsletter Section]
    end
    
    subgraph "Content Layer"
        K[MDX/Markdown Files] --> L[Content Parser]
        L --> M[Article Data]
        L --> N[Category Data]
    end
    
    subgraph "Styling"
        O[Tailwind CSS] --> P[Dark Theme Config]
        O --> Q[Custom Components]
        O --> R[Responsive Breakpoints]
    end
    
    M --> E2
    N --> E3
    P --> A
```

## Sequence Diagrams

### Homepage Load Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant NextJS as Next.js Server
    participant Content as Content Layer (MDX)
    
    User->>Browser: Visit homepage
    Browser->>NextJS: GET /
    NextJS->>Content: Fetch featured articles
    Content-->>NextJS: Article data (MDX parsed)
    NextJS->>Content: Fetch categories
    Content-->>NextJS: Category data
    NextJS-->>Browser: SSG HTML + JSON
    Browser-->>User: Render dark-themed page
    User->>Browser: Scroll / Interact
    Browser->>Browser: Trigger animations
```

### Newsletter Subscription Flow

```mermaid
sequenceDiagram
    participant User
    participant Form as Newsletter Form
    participant API as API Route (/api/subscribe)
    participant Service as Email Service
    
    User->>Form: Enter email
    User->>Form: Click "Subscribe"
    Form->>Form: Validate email format
    Form->>API: POST /api/subscribe {email}
    API->>API: Validate & sanitize
    API->>Service: Add subscriber
    Service-->>API: Success/Error
    API-->>Form: Response
    Form-->>User: Show success/error message
```

### Article Navigation Flow

```mermaid
sequenceDiagram
    participant User
    participant Browser
    participant NextJS as Next.js
    participant Content as Content Layer
    
    User->>Browser: Click article card
    Browser->>NextJS: GET /articles/[slug]
    NextJS->>Content: Fetch article by slug
    Content-->>NextJS: Full article MDX
    NextJS-->>Browser: Rendered article page
    Browser-->>User: Display article with reading time
```

## Components and Interfaces

### Component 1: Header/Navigation

**Purpose**: সাইটের প্রধান navigation bar প্রদর্শন করা - logo, nav links, এবং subscribe button সহ।

```typescript
interface HeaderProps {
  currentPath: string;
}

interface NavLink {
  label: string;
  href: string;
  isActive: boolean;
}

interface HeaderComponent {
  logo: {
    icon: "atom"; // Science/atom icon
    title: "Curious Mind";
    subtitle: "SCIENCE & TECHNOLOGY";
  };
  navLinks: NavLink[];
  subscribeButton: {
    label: "Subscribe";
    variant: "primary"; // Purple/violet filled
  };
}
```

**Navigation Links**:
- Home (`/`)
- Articles (`/articles`)
- Categories (`/categories`)
- About Me (`/about`)
- Projects (`/projects`)
- Contact (`/contact`)

**Responsibilities**:
- সব পেজে consistent navigation প্রদর্শন
- Current page হাইলাইট করা
- Mobile-এ hamburger menu দেখানো
- Sticky/fixed position on scroll

---

### Component 2: Hero Section

**Purpose**: ল্যান্ডিং পেজের প্রধান hero area - welcome message, heading, description, এবং CTA buttons সহ।

```typescript
interface HeroSectionProps {
  welcomeLabel: string;      // "WELCOME TO MY BLOG"
  heading: {
    text: string;            // "Exploring Ideas. Understanding the Future."
    highlightWord: string;   // "Future." (purple/gradient color)
  };
  description: string;       // Blog description text
  primaryCTA: {
    label: string;           // "Latest Articles →"
    href: string;            // "/articles"
    variant: "filled";       // Purple filled button
  };
  secondaryCTA: {
    label: string;           // "About Me"
    href: string;            // "/about"
    variant: "outline";      // Outline button
  };
  heroImage: {
    src: string;             // Space/earth image
    alt: string;
  };
  paginationDots: number[];  // [1, 2, 3, ...] sidebar dots
}
```

**Responsibilities**:
- আকর্ষণীয় hero section প্রদর্শন
- Split layout: left (text) + right (image)
- Purple gradient text highlighting
- Numbered pagination dots (01, 02, 03) left sidebar
- Responsive: stacks vertically on mobile

---

### Component 3: Featured Articles Section

**Purpose**: সর্বশেষ/ফিচার্ড আর্টিকেল কার্ডগুলো grid layout-এ দেখানো।

```typescript
interface ArticleCard {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: {
    name: string;
    color: string;          // Category-specific color
  };
  coverImage: string;
  publishedDate: string;
  readingTime: string;      // e.g., "5 min read"
}

interface FeaturedArticlesSectionProps {
  sectionLabel: string;      // "FEATURED ARTICLES"
  heading: {
    text: string;            // "Latest from the Lab"
    highlightWord: string;   // "Lab" (purple color)
  };
  viewAllLink: {
    label: string;           // "View all articles →"
    href: string;            // "/articles"
  };
  articles: ArticleCard[];   // 3 featured articles
}
```

**Article Cards Design**:
- Card 1: "The Quantum Internet: Closer Than You Think" - Physics (blue tag)
- Card 2: "Can Machines Be Creative? Exploring AI Creativity" - AI & Robotics (green tag)
- Card 3: "New Exoplanets Discovered in Habitable Zone" - Astronomy (orange tag)

**Responsibilities**:
- 3-column grid layout (desktop), stacks on mobile
- Dark background cards with rounded corners
- Image at top, content below
- Category color-coded tags
- Date and reading time display

---

### Component 4: Browse Topics/Categories Section

**Purpose**: সব ক্যাটেগরি আইকন ও আর্টিকেল সংখ্যা সহ প্রদর্শন।

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;             // Icon identifier
  articleCount: number;
  href: string;
}

interface BrowseTopicsSectionProps {
  sectionLabel: string;      // "BROWSE TOPICS"
  heading: string;           // "Explore by Category"
  categories: Category[];
}
```

**Categories Data**:
| Category | Icon | Articles |
|----------|------|----------|
| Physics | atom | 12 |
| AI & Robotics | robot | 15 |
| Space | rocket | 10 |
| Biotechnology | DNA | 8 |
| Programming | code | 18 |
| Sustainability | leaf | 9 |

**Responsibilities**:
- 6-column grid (desktop), 3x2 (tablet), 2x3 (mobile)
- প্রতিটি category item-এ icon, name, article count
- Hover effects with purple accent
- Click করলে category page-এ navigate

---

### Component 5: Newsletter Section

**Purpose**: Email subscription form purple gradient background-এ।

```typescript
interface NewsletterSectionProps {
  label: string;             // "STAY CURIOUS 🚀"
  heading: string;           // "Get new insights in your inbox"
  description: string;       // Newsletter description
  form: {
    emailPlaceholder: string; // "Enter your email"
    submitLabel: string;      // "Subscribe"
  };
  backgroundStyle: "purple-gradient-with-space-imagery";
}

interface NewsletterFormState {
  email: string;
  isSubmitting: boolean;
  isSuccess: boolean;
  error: string | null;
}
```

**Responsibilities**:
- Purple gradient background with space imagery
- Email input field with validation
- Subscribe button
- Success/error state handling
- Responsive layout

---

### Component 6: Footer

**Purpose**: সাইটের footer section - logo, copyright, links, এবং social icons।

```typescript
interface FooterProps {
  logo: {
    title: "Curious Mind";
    subtitle: "SCIENCE & TECHNOLOGY";
  };
  copyright: string;         // "© 2024 Curious Mind. All rights reserved."
  links: {
    label: string;
    href: string;
  }[];                       // Privacy Policy, Terms of Use, Sitemap
  socialLinks: {
    platform: "twitter" | "github" | "linkedin" | "email";
    href: string;
    icon: string;
  }[];
}
```

**Responsibilities**:
- Logo ও branding repeat
- Copyright notice
- Legal links (Privacy, Terms, Sitemap)
- Social media icons (Twitter, GitHub, LinkedIn, Email)
- Dark background, consistent with site theme

## Data Models

### Model 1: Article

```typescript
interface Article {
  id: string;
  slug: string;
  title: string;
  description: string;
  content: string;           // MDX content
  category: CategoryRef;
  coverImage: string;
  publishedDate: string;     // ISO date string
  updatedDate?: string;
  readingTime: number;       // minutes
  tags: string[];
  featured: boolean;
  author: AuthorInfo;
}

interface CategoryRef {
  id: string;
  name: string;
  slug: string;
  color: string;             // Hex color for category tag
}

interface AuthorInfo {
  name: string;
  avatar: string;
  bio: string;
}
```

**Validation Rules**:
- `slug` must be unique, URL-safe (lowercase, hyphens only)
- `title` must be non-empty, max 120 characters
- `description` must be non-empty, max 300 characters
- `coverImage` must be a valid image path
- `publishedDate` must be valid ISO date string
- `readingTime` must be positive integer
- `category` must reference an existing category

---

### Model 2: Category

```typescript
interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;              // Icon component name
  color: string;             // Hex color for tags
  description: string;
  articleCount: number;      // Computed from articles
}
```

**Predefined Categories**:
```typescript
const CATEGORIES: Category[] = [
  { id: "1", name: "Physics", slug: "physics", icon: "Atom", color: "#3B82F6", description: "...", articleCount: 12 },
  { id: "2", name: "AI & Robotics", slug: "ai-robotics", icon: "Robot", color: "#10B981", description: "...", articleCount: 15 },
  { id: "3", name: "Space", slug: "space", icon: "Rocket", color: "#F59E0B", description: "...", articleCount: 10 },
  { id: "4", name: "Biotechnology", slug: "biotechnology", icon: "Dna", color: "#EC4899", description: "...", articleCount: 8 },
  { id: "5", name: "Programming", slug: "programming", icon: "Code", color: "#8B5CF6", description: "...", articleCount: 18 },
  { id: "6", name: "Sustainability", slug: "sustainability", icon: "Leaf", color: "#22C55E", description: "...", articleCount: 9 },
];
```

**Validation Rules**:
- `name` must be unique and non-empty
- `slug` must be unique, URL-safe
- `color` must be valid hex color code
- `articleCount` must be non-negative integer

---

### Model 3: Newsletter Subscriber

```typescript
interface NewsletterSubscriber {
  id: string;
  email: string;
  subscribedAt: string;      // ISO date
  isActive: boolean;
}
```

**Validation Rules**:
- `email` must be valid email format
- `email` must be unique (no duplicate subscriptions)
- `subscribedAt` must be valid ISO date

---

### Model 4: Site Configuration

```typescript
interface SiteConfig {
  title: string;              // "Curious Mind"
  subtitle: string;           // "SCIENCE & TECHNOLOGY"
  description: string;
  author: AuthorInfo;
  url: string;
  socialLinks: {
    twitter?: string;
    github?: string;
    linkedin?: string;
    email?: string;
  };
  theme: {
    primaryColor: string;     // Purple/violet - "#8B5CF6"
    backgroundColor: string;  // Deep navy - "#0F172A"
    surfaceColor: string;     // Card background - "#1E293B"
    textColor: string;        // Primary text - "#F8FAFC"
    mutedColor: string;       // Muted text - "#94A3B8"
  };
}
```

## Design Tokens & Theme

### Color Palette

```typescript
const theme = {
  colors: {
    // Primary Colors
    primary: {
      DEFAULT: "#8B5CF6",     // Purple/violet - main accent
      hover: "#7C3AED",      // Darker purple for hover
      light: "#A78BFA",      // Lighter purple
      gradient: "linear-gradient(135deg, #8B5CF6, #6366F1)", // Purple gradient
    },
    // Background Colors
    background: {
      DEFAULT: "#0F172A",     // Deep navy - main background
      surface: "#1E293B",     // Card/surface background
      elevated: "#334155",    // Elevated elements
    },
    // Text Colors
    text: {
      primary: "#F8FAFC",     // White/light - main text
      secondary: "#CBD5E1",   // Slightly muted
      muted: "#94A3B8",       // Muted/gray text
    },
    // Category Colors
    category: {
      physics: "#3B82F6",     // Blue
      aiRobotics: "#10B981",  // Green
      space: "#F59E0B",       // Amber/Orange
      biotechnology: "#EC4899", // Pink
      programming: "#8B5CF6", // Purple
      sustainability: "#22C55E", // Green
    },
  },
  // Typography
  fonts: {
    heading: "Inter, sans-serif",
    body: "Inter, sans-serif",
    mono: "JetBrains Mono, monospace",
  },
  // Spacing & Sizing
  borderRadius: {
    card: "12px",
    button: "8px",
    input: "8px",
    full: "9999px",
  },
  // Breakpoints
  breakpoints: {
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
};
```

## Page Structure & Layout

### Homepage Layout

```typescript
interface HomePageLayout {
  sections: [
    "Header",              // Fixed top navigation
    "HeroSection",         // Full viewport hero with image
    "FeaturedArticles",    // 3-card grid
    "BrowseTopics",        // 6-category grid
    "NewsletterSection",   // Purple gradient CTA
    "Footer",              // Site footer
  ];
}
```

### Responsive Behavior

```typescript
interface ResponsiveConfig {
  header: {
    desktop: "horizontal nav with all links visible";
    mobile: "hamburger menu with slide-out drawer";
  };
  hero: {
    desktop: "split layout - text left, image right";
    tablet: "stacked - text top, image bottom (smaller)";
    mobile: "stacked - text only, image as background";
  };
  featuredArticles: {
    desktop: "3 columns";
    tablet: "2 columns + 1 below";
    mobile: "1 column stacked";
  };
  browseTopics: {
    desktop: "6 columns (1 row)";
    tablet: "3 columns (2 rows)";
    mobile: "2 columns (3 rows)";
  };
  newsletter: {
    desktop: "centered content with wide input";
    mobile: "full-width stacked input and button";
  };
}
```

## Error Handling

### Error Scenario 1: Article Not Found

**Condition**: যখন user একটি invalid/non-existent article slug access করে
**Response**: Custom 404 page দেখানো হবে সাইটের theme অনুযায়ী
**Recovery**: "Back to Articles" button দিয়ে articles listing page-এ redirect

### Error Scenario 2: Newsletter Subscription Failure

**Condition**: যখন email subscription API call fail করে (network error, invalid email, duplicate)
**Response**: Form-এ inline error message দেখানো হবে
**Recovery**: 
- Invalid email: "অনুগ্রহ করে সঠিক ইমেইল দিন" message
- Duplicate: "এই ইমেইল আগে থেকেই subscribe করা আছে" message
- Network error: "কিছু সমস্যা হয়েছে, আবার চেষ্টা করুন" message with retry button

### Error Scenario 3: Image Loading Failure

**Condition**: যখন cover image বা hero image load হয় না
**Response**: Placeholder/fallback image দেখানো হবে
**Recovery**: Category-specific default placeholder images ব্যবহার করা হবে

### Error Scenario 4: Content Parse Error

**Condition**: যখন MDX content parse করতে error হয়
**Response**: Error boundary component একটি fallback UI দেখাবে
**Recovery**: "Content unavailable" message সহ homepage-এ ফেরত যাওয়ার link

## Testing Strategy

### Unit Testing Approach

**Framework**: Jest + React Testing Library

- প্রতিটি component এর isolated rendering test
- Props variation tests (different data, empty states)
- User interaction tests (button clicks, form submission)
- Responsive behavior tests (viewport changes)
- Theme/styling tests (correct colors applied)

**Key Test Cases**:
- Header: Navigation link rendering, active state, mobile menu toggle
- Hero: CTA button clicks, text content rendering
- Article Cards: Data display, category color, click navigation
- Newsletter Form: Email validation, submit handling, success/error states
- Footer: Social link rendering, copyright text

### Property-Based Testing Approach

**Property Test Library**: fast-check

**Properties to Test**:
1. **Article slug uniqueness**: সব generated slugs unique হতে হবে
2. **Reading time calculation**: Word count অনুযায়ী reading time সবসময় positive integer
3. **Category article count consistency**: Category count সবসময় actual articles-এর সাথে match করবে
4. **Email validation**: Valid email format সবসময় accept, invalid সবসময় reject
5. **Responsive layout**: যেকোনো viewport width-এ layout break হবে না

### Integration Testing Approach

**Framework**: Playwright

- Full page navigation flow test
- Newsletter subscription end-to-end
- Article browsing and reading flow
- Category filtering
- Mobile responsive behavior
- Dark theme consistency across pages
- SEO meta tags verification

## Performance Considerations

### Static Site Generation (SSG)
- সব article pages build time-এ pre-render হবে
- Incremental Static Regeneration (ISR) নতুন article add করলে
- Image optimization: Next.js Image component ব্যবহার

### Performance Targets
- First Contentful Paint (FCP): < 1.5s
- Largest Contentful Paint (LCP): < 2.5s
- Cumulative Layout Shift (CLS): < 0.1
- Time to Interactive (TTI): < 3.5s

### Optimization Strategies
- Image lazy loading (below-the-fold images)
- Font preloading (Inter font family)
- CSS purging (unused Tailwind classes remove)
- Code splitting per page
- Hero image priority loading

## Security Considerations

### Newsletter Form Security
- Email input sanitization (XSS prevention)
- Rate limiting on subscription API (max 5 requests/minute per IP)
- CSRF token validation
- Honeypot field for bot prevention

### Content Security
- Content Security Policy (CSP) headers
- No inline scripts (all scripts bundled)
- Image sources restricted to known domains
- HTTPS enforced

### General
- No sensitive data stored client-side
- Environment variables for API keys/secrets
- Input validation on all form fields

## Animations & Transitions

```typescript
interface AnimationConfig {
  // Page transitions
  pageTransition: {
    type: "fade";
    duration: "300ms";
    easing: "ease-in-out";
  };
  // Scroll animations
  scrollReveal: {
    type: "fade-up";
    duration: "600ms";
    delay: "100ms"; // staggered for multiple items
    threshold: 0.1; // trigger at 10% visibility
  };
  // Hover effects
  cardHover: {
    transform: "translateY(-4px)";
    shadow: "elevated";
    duration: "200ms";
  };
  // Button interactions
  buttonHover: {
    scale: 1.02;
    duration: "150ms";
  };
  // Hero section
  heroEntrance: {
    textSlideIn: "from-left, 800ms";
    imageSlideIn: "from-right, 1000ms";
    stagger: "200ms between elements";
  };
}
```

## Dependencies

### Core Framework
- **Next.js 14+** - React framework with App Router, SSG, ISR
- **React 18+** - UI library
- **TypeScript 5+** - Type safety

### Styling
- **Tailwind CSS 3+** - Utility-first CSS framework
- **tailwind-merge** - Conditional class merging
- **clsx** - Class name utility

### Content
- **next-mdx-remote** or **contentlayer** - MDX content parsing
- **gray-matter** - Frontmatter parsing
- **reading-time** - Article reading time calculation
- **rehype-highlight** - Code syntax highlighting

### UI Components
- **lucide-react** - Icon library (atom, rocket, code, leaf, etc.)
- **framer-motion** - Animations and transitions

### Testing
- **Jest** - Unit testing
- **React Testing Library** - Component testing
- **Playwright** - E2E testing
- **fast-check** - Property-based testing

### Development
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **husky** - Git hooks

## File/Folder Structure

```
/
├── app/
│   ├── layout.tsx              # Root layout (Header + Footer)
│   ├── page.tsx                # Homepage
│   ├── articles/
│   │   ├── page.tsx            # Articles listing
│   │   └── [slug]/
│   │       └── page.tsx        # Individual article
│   ├── categories/
│   │   ├── page.tsx            # Categories listing
│   │   └── [slug]/
│   │       └── page.tsx        # Category articles
│   ├── about/
│   │   └── page.tsx            # About page
│   ├── projects/
│   │   └── page.tsx            # Projects page
│   ├── contact/
│   │   └── page.tsx            # Contact page
│   └── api/
│       └── subscribe/
│           └── route.ts        # Newsletter API
├── components/
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── MobileNav.tsx
│   ├── home/
│   │   ├── HeroSection.tsx
│   │   ├── FeaturedArticles.tsx
│   │   ├── BrowseTopics.tsx
│   │   └── NewsletterSection.tsx
│   ├── articles/
│   │   ├── ArticleCard.tsx
│   │   └── ArticleContent.tsx
│   └── ui/
│       ├── Button.tsx
│       ├── Input.tsx
│       ├── Badge.tsx
│       └── SectionHeader.tsx
├── content/
│   └── articles/              # MDX article files
│       ├── quantum-internet.mdx
│       ├── ai-creativity.mdx
│       └── new-exoplanets.mdx
├── lib/
│   ├── articles.ts            # Article fetching utilities
│   ├── categories.ts          # Category data
│   └── utils.ts               # Shared utilities
├── public/
│   └── images/                # Static images
├── styles/
│   └── globals.css            # Global styles + Tailwind
├── tailwind.config.ts
├── next.config.js
└── tsconfig.json
```

## Correctness Properties

1. **Navigation Consistency**: প্রতিটি page-এ Header ও Footer সঠিকভাবে render হবে এবং সব nav links কাজ করবে
2. **Article Data Integrity**: প্রতিটি article card-এ title, description, category, date, এবং reading time সবসময় প্রদর্শিত হবে (কোনো field missing থাকবে না)
3. **Category Count Accuracy**: Browse Topics section-এ দেখানো article count সবসময় actual published articles-এর সংখ্যার সাথে match করবে
4. **Responsive Layout Integrity**: যেকোনো viewport width-এ (320px-2560px) কোনো content overflow বা layout break হবে না
5. **Theme Consistency**: সব pages ও components একই dark theme color palette ব্যবহার করবে
6. **Newsletter Form Validation**: Invalid email কখনো submit হবে না; valid email সবসময় submit হতে পারবে
7. **SEO Completeness**: প্রতিটি page-এ unique title, description meta tag থাকবে
8. **Image Fallback**: যেকোনো image load failure-তে appropriate fallback/placeholder দেখানো হবে
9. **Accessibility**: সব interactive elements keyboard-accessible হবে এবং proper ARIA labels থাকবে
10. **Performance Budget**: LCP < 2.5s এবং CLS < 0.1 সব pages-এ maintain হবে
