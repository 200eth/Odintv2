## 1. Product Overview
Convert the existing Next.js enterprise cybersecurity website to a static HTML/CSS/JavaScript website while preserving all pages, functionality, responsiveness, accessibility, and SEO features. The conversion must maintain the professional appearance and enterprise-grade compliance standards required for Odint's Lucent platform.

The target is a fully static website that can be deployed to any web server without Node.js dependencies, while maintaining the same user experience and visual design as the original Next.js application.

## 2. Core Features

### 2.1 User Roles
| Role | Registration Method | Core Permissions |
|------|---------------------|------------------|
| Website Visitor | No registration required | Browse all public pages, access all content, submit contact forms |
| Mobile User | No registration required | Same as Website Visitor with touch-optimized interface |

### 2.2 Feature Module
Our static website conversion consists of the following main pages:
1. **Homepage**: Hero section with animated background, value propositions, sector targeting, outcomes showcase, and call-to-action sections.
2. **Platform Page**: Detailed platform overview and capabilities presentation.
3. **Modules Page**: Comprehensive module listings and feature descriptions.
4. **Features Section**: 12 specialized feature pages including digital risk protection, AI technology, SOC workflows, and integrations.
5. **Solutions Section**: 25+ solution pages covering business continuity, compliance, ransomware defense, dark web monitoring, and specialized security solutions.
6. **Industries Section**: 15+ industry-specific pages for government, financial services, healthcare, energy, and other critical sectors.
7. **Company Pages**: About Us, Careers, Contact Us, Resources, Legal, and Privacy Policy pages.

### 2.3 Page Details
| Page Name | Module Name | Feature description |
|-----------|-------------|---------------------|
| Homepage | Hero Section | Display animated globe background with gradient overlay, headline text, descriptive paragraph, and dual call-to-action buttons for demo requests and assessments. |
| Homepage | Value Propositions | Present three core value propositions using bento grid layout with icons, titles, and descriptive text about Malaysia-ready intelligence and seamless integrations. |
| Homepage | What You Get | Showcase unified visibility, data feeds, and recommendations using bento grid with shield, network, and lightning icons. |
| Homepage | Critical Sectors | Display 3-column grid of target sectors (government, financial, infrastructure) with icons and brief descriptions. |
| Homepage | Outcomes | Present 4-column grid of measurable outcomes including threat identification speed, fraud reduction, operational resilience, and trust building. |
| Homepage | Call-to-Action | Large blue section with demo request button and compelling headline about protecting Malaysian organizations. |
| Homepage | Legal Notice | Footer disclaimer about feature specifications and copyright information. |
| Homepage | Summary | Final 4-column grid summarizing platform capabilities, module coverage, dashboard features, and deployment benefits. |
| Global Header | Navigation | Sticky header with logo, platform/modules links, three dropdown menus (features, solutions, industries), and company links with scroll-based shadow effects. |
| Global Header | Dropdown Menus | Three comprehensive dropdown menus with 5+ items each, featuring hover effects, keyboard navigation, and smooth transitions. |
| Global Footer | Company Info | Display logo, company description, copyright notice, and quick links organized in columns. |
| Global Footer | Legal Links | Bottom section with legal/privacy links and compliance statement. |
| Platform Page | Platform Overview | Comprehensive platform capabilities presentation with detailed feature descriptions. |
| Modules Page | Module Listings | Complete module catalog with feature descriptions and capability overviews. |
| Features Pages | Feature Details | 12 individual feature pages with specialized content for each capability area. |
| Solutions Pages | Solution Details | 25+ individual solution pages addressing specific security challenges and use cases. |
| Industries Pages | Industry Details | 15+ industry-specific pages with tailored content for each sector. |
| Company Pages | Company Information | Static pages for about, careers, contact, resources, legal, and privacy content. |

## 3. Core Process
**Visitor Flow**: User lands on homepage → Views hero section and value propositions → Explores features via dropdown navigation → Navigates to solutions or industry pages → Accesses company information → Submits contact form for demo request.

**Navigation Flow**: All pages accessible through header navigation with dropdown menus → Mobile users access hamburger menu → Footer provides additional navigation options → All internal links maintain SPA-like behavior through JavaScript routing.

```mermaid
graph TD
  A[Homepage] --> B[Platform Page]
  A --> C[Modules Page]
  A --> D[Features Dropdown]
  A --> E[Solutions Dropdown]
  A --> F[Industries Dropdown]
  A --> G[Company Pages]
  D --> H[Digital Risk Protection]
  D --> I[AI Technology]
  D --> J[SOC Workflows]
  E --> K[Business Continuity]
  E --> L[Compliance Management]
  E --> M[Ransomware Defense]
  F --> N[Government Sector]
  F --> O[Financial Services]
  F --> P[Healthcare]
  G --> Q[About Us]
  G --> R[Careers]
  G --> S[Contact Us]
```

## 4. User Interface Design

### 4.1 Design Style
- **Primary Colors**: Deep blue (#2563eb), white background, gray-50 sections
- **Accent Color**: #46C1BF (teal accent for highlights)
- **Button Style**: Rounded corners (rounded-lg), shadow effects, hover transitions
- **Typography**: Inter font family with system fallbacks, font sizes ranging from text-xs to text-6xl
- **Layout Style**: Card-based design with bento grid system, max-w-7xl container width
- **Icons**: Lucide React icons (Shield, Radar, Network, Zap, Building, ChevronDown)
- **Animations**: Smooth transitions (duration-200), hover effects, dropdown animations

### 4.2 Page Design Overview
| Page Name | Module Name | UI Elements |
|-----------|-------------|-------------|
| Homepage | Hero Section | Full-screen height with globe SVG background, blue-to-gray gradient overlay, centered white text, two prominent CTA buttons with hover effects. |
| Homepage | Value Propositions | Light gray background, centered heading, three-column bento grid with blue icons, card shadows, and hover animations. |
| Homepage | What You Get | White background, centered heading, three-column bento grid with colored icons and descriptive cards. |
| Homepage | Critical Sectors | Gray-50 background, two-column heading, three-column card grid with blue circular icons and white cards with subtle shadows. |
| Homepage | Outcomes | White background, centered heading, four-column grid of white cards with gray text and border shadows. |
| Homepage | Call-to-Action | Blue-600 background, white heading and text, centered demo button with white background and blue text. |
| Global Header | Main Navigation | White sticky header with subtle shadow, blue logo, horizontal navigation with dropdown triggers, scroll-based shadow enhancement. |
| Global Header | Dropdown Menus | White rounded-xl dropdowns with shadow-xl, hover:bg-blue-50 effects, smooth opacity and translate transitions. |
| Global Footer | Main Footer | Gray-900 background, white text, four-column grid layout, company logo and description, organized link sections. |
| Global Footer | Bottom Bar | Gray-800 border-top, horizontal layout with legal links and compliance statement. |

### 4.3 Responsiveness
- **Desktop-First Approach**: Designed for 1280px+ screens with max-w-7xl container
- **Tablet Adaptation**: md: breakpoint adjustments for grid layouts (md:grid-cols-2, md:grid-cols-3)
- **Mobile Optimization**: sm: breakpoint for single-column layouts, hamburger menu for navigation
- **Touch Interactions**: Optimized button sizes, touch-friendly dropdowns, swipe-compatible carousels
- **Flexible Typography**: Responsive text sizes (text-4xl md:text-6xl, text-lg md:text-2xl)

### 4.4 Accessibility Requirements
- **WCAG 2.2 AA Compliance**: Semantic HTML structure, ARIA labels where needed
- **Keyboard Navigation**: Full keyboard accessibility for dropdown menus and interactive elements
- **Focus Management**: Visible focus indicators, proper focus order, skip links for screen readers
- **Color Contrast**: High contrast ratios between text and backgrounds (white on blue, gray on white)
- **Screen Reader Support**: Proper heading hierarchy, descriptive alt text for images, semantic landmarks
- **Reduced Motion**: Respect prefers-reduced-motion media queries for users with vestibular disorders