## 1. Architecture Design

```mermaid
graph TD
    A[User Browser] --> B[Static HTML Files]
    A --> C[CSS Stylesheets]
    A --> D[JavaScript Files]
    A --> E[Asset Files]
    
    B --> B1[index.html]
    B --> B2[platform.html]
    B --> B3[modules.html]
    B --> B4[features/*.html]
    B --> B5[solutions/*.html]
    B --> B6[industries/*.html]
    B --> B7[company/*.html]
    
    C --> C1[styles/main.css]
    C --> C2[styles/responsive.css]
    C --> C3[styles/components.css]
    
    D --> D1[js/navigation.js]
    D --> D2[js/dropdowns.js]
    D --> D3[js/smooth-scroll.js]
    D --> D4[js/forms.js]
    
    E --> E1[images/*.png]
    E --> E2[images/*.svg]
    E --> E3[fonts/inter/*.woff2]
    
    subgraph "Static Assets"
        B
        C
        D
        E
    end
```

## 2. Technology Description
- **Frontend**: Vanilla HTML5 + CSS3 + ES6+ JavaScript
- **Build Tool**: None required (static files)
- **CSS Framework**: Custom CSS based on Tailwind CSS patterns
- **JavaScript**: Vanilla JS with modern ES6+ features
- **Asset Optimization**: Manual optimization for images and fonts
- **Deployment**: Any static web server (Apache, Nginx, S3, GitHub Pages)

## 3. Route Definitions
| Route | File | Purpose |
|-------|------|---------|
| / | index.html | Homepage with hero, value props, sectors, outcomes |
| /platform | platform.html | Platform overview and capabilities |
| /modules | modules.html | Module catalog and feature listings |
| /features/* | features/*.html | Individual feature pages (12 pages) |
| /solutions/* | solutions/*.html | Solution-specific pages (25+ pages) |
| /industries/* | industries/*.html | Industry-specific pages (15+ pages) |
| /about-us | about-us.html | Company information and team |
| /careers | careers.html | Job listings and company culture |
| /contact-us | contact-us.html | Contact form and support information |
| /resources | resources.html | Documentation and resources |
| /legal | legal.html | Legal information and terms |
| /privacy-policy | privacy-policy.html | Privacy policy and data handling |

## 4. File Structure Mapping (Exact Next.js Parity)

### 4.1 LUCENT Page Structure
```
/
├── index.html                          Front Page (Page)
├── platform.html                       Platform (Page)
├── modules.html                        Modules (Page)
├── solutions/                          Solutions (Page)
│   ├── index.html
│   ├── business-continuity-resilience.html                                Business Continuity & Resilience (Subpage)
│   ├── enterprise-regulatory-compliance.html                               Enterprise Regulatory Compliance & Audit Readiness (Subpage)
│   ├── ransomware-preparedness.html                                        Ransomware Preparedness & Leak Site Monitoring (Subpage)
│   ├── dark-web-exposure.html                                              Dark Web Exposure & Access Broker Sales (Subpage)
│   ├── phishing-brand-impersonation.html                                   Phishing & Brand Impersonation (Subpage)
│   ├── compromised-credentials.html                                        Compromised Credentials & Account Takeover (Subpage)
│   ├── external-attack-surface.html                                        External Attack Surface & Shadow IT (Subpage)
│   ├── supply-chain-risk.html                                              Supply Chain & Third‑Party Risk (Subpage)
│   ├── financial-crime-fraud.html                                          Financial Crime & Fraud Prevention (Subpage)
│   ├── data-leakage-ip-protection.html                                     Data Leakage & IP Protection (Subpage)
│   ├── executive-vip-protection.html                                       Executive & VIP Protection (Subpage)
│   ├── ddos-service-disruption.html                                        DDoS & Service Disruption Early Warning (Subpage)
│   ├── vulnerability-prioritization.html                                   Vulnerability Prioritization & Patch Intelligence (Subpage)
│   ├── incident-investigation.html                                         Incident Investigation & Evidence Development (Subpage)
│   ├── misinformation-brand-reputation.html                                 Misinformation/Disinformation & Brand Reputation (Subpage)
│   ├── insider-access-sales.html                                           Insider Access Sales & Employee Impersonation (Subpage)
│   ├── counterfeit-marketplace-abuse.html                                  Counterfeit & Marketplace Abuse (Subpage)
│   ├── drug-trafficking-illicit-trade.html                                 Drug Trafficking & Illicit Trade Intelligence (Subpage)
│   ├── wildlife-poaching-environmental-crime.html                          Wildlife Poaching & Environmental Crime (Subpage)
│   ├── business-email-compromise.html                                      Business Email Compromise and Procurement Fraud (Subpage)
│   ├── crypto-web3-risk.html                                               Crypto and Web3 Risk (Subpage)
│   └── physical-security-threat-signals.html                               Physical Security Threat Signals and Event Safety (Subpage)
├── industries/                         Industries (Page)
│   ├── index.html
│   ├── financial-services.html                                             Financial Services (Subpage)
│   ├── telecommunications.html                                             Telecommunications (Subpage)
│   ├── government-public-sector.html                                       Government & Public Sector (Subpage)
│   ├── law-enforcement-security-agencies.html                              Law Enforcement & Security Agencies (Subpage)
│   ├── healthcare.html                                                     Healthcare (Subpage)
│   ├── logistics-supply-chain.html                                         Logistics & Supply Chain (Subpage)
│   ├── energy-utilities.html                                               Energy & Utilities (Subpage)
│   ├── manufacturing.html                                                  Manufacturing (Subpage)
│   ├── retail-ecommerce.html                                               Retail & eCommerce (Subpage)
│   ├── education-research.html                                             Education & Research (Subpage)
│   ├── insurance.html                                                      Insurance (Subpage)
│   └── other-industries.html                                               Other Industries (Subpage)
├── features/                           Features (Page)
│   ├── index.html
│   ├── digital-risk-protection.html                                        Digital Risk Protection (Subpage)
│   ├── mssps-and-partners.html                                             MSSPs and Partners (Subpage)
│   ├── technology-and-ai.html                                              Technology and AI (Subpage)
│   ├── integrations-and-architecture.html                                  Integrations and Architecture (Subpage)
│   └── soc-workflows.html                                                  SOC Workflows (Subpage)
├── getting-started.html                 Getting Started (Page)
└── company/
    ├── resources.html                   Resources (Page)
    ├── about-us.html                    About Us (Page)
    ├── careers.html                     Careers (Page)
    ├── contact-us.html                  Contact Us (Page)
    ├── legal.html                       Legal (Page)
    └── privacy-policy.html              Privacy Policy (Page)
```

### 4.2 CSS Architecture
```css
/* Main stylesheet structure */
styles/
├── main.css        /* Core styles, typography, colors */
├── layout.css      /* Grid systems, containers, spacing */
├── components.css  /* Reusable components (buttons, cards, forms) */
├── navigation.css  /* Header, dropdowns, mobile menu */
├── responsive.css  /* Breakpoint-specific styles */
├── utilities.css   /* Helper classes (similar to Tailwind) */
└── accessibility.css /* WCAG compliance styles */
```

### 4.3 JavaScript Architecture
```javascript
js/
├── main.js          /* Main initialization and global functions */
├── navigation.js     /* Header behavior and dropdown management */
├── smooth-scroll.js /* Smooth scrolling for internal links */
├── forms.js         /* Form validation and submission */
├── accessibility.js /* Keyboard navigation and ARIA management */
└── utils.js         /* Utility functions and helpers */
```

## 5. CSS Implementation Strategy

### 5.1 Tailwind CSS to Vanilla CSS Conversion
- **Container System**: Convert `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8` to custom container classes
- **Grid System**: Recreate Tailwind's grid utilities with custom CSS
- **Spacing**: Implement consistent spacing scale (4, 6, 8, 12, 16, 20, 24, etc.)
- **Colors**: Extract and define color variables from Tailwind configuration
- **Typography**: Convert text sizes and font weights to custom classes
- **Shadows**: Recreate shadow-sm, shadow-lg, shadow-xl effects
- **Transitions**: Implement hover and focus transitions

### 5.2 Key CSS Classes to Implement
```css
/* Container system */
.container { max-width: 1280px; margin: 0 auto; padding: 0 1rem; }
.container-sm { padding: 0 1.5rem; }
.container-lg { padding: 0 2rem; }

/* Grid system */
.grid { display: grid; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.grid-cols-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
.grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
.grid-cols-4 { grid-template-columns: repeat(4, minmax(0, 1fr)); }

/* Flexbox utilities */
.flex { display: flex; }
.items-center { align-items: center; }
.justify-center { justify-content: center; }
.justify-between { justify-content: space-between; }
.flex-col { flex-direction: column; }
.flex-row { flex-direction: row; }

/* Spacing utilities */
.p-4 { padding: 1rem; }
.p-6 { padding: 1.5rem; }
.p-8 { padding: 2rem; }
.m-4 { margin: 1rem; }
.mb-4 { margin-bottom: 1rem; }
.mb-6 { margin-bottom: 1.5rem; }
.mb-8 { margin-bottom: 2rem; }

/* Color system */
.text-white { color: #ffffff; }
.text-gray-600 { color: #4b5563; }
.text-gray-900 { color: #111827; }
.bg-blue-600 { background-color: #2563eb; }
.bg-gray-50 { background-color: #f9fafb; }
.bg-white { background-color: #ffffff; }

/* Typography */
.text-sm { font-size: 0.875rem; line-height: 1.25rem; }
.text-lg { font-size: 1.125rem; line-height: 1.75rem; }
.text-xl { font-size: 1.25rem; line-height: 1.75rem; }
.text-2xl { font-size: 1.5rem; line-height: 2rem; }
.text-3xl { font-size: 1.875rem; line-height: 2.25rem; }
.text-4xl { font-size: 2.25rem; line-height: 2.5rem; }
.text-6xl { font-size: 3.75rem; line-height: 1; }

/* Shadows */
.shadow-sm { box-shadow: 0 1px 2px 0 rgba(0, 0, 0, 0.05); }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
.shadow-xl { box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04); }

/* Transitions */
.transition-all { transition-property: all; }
.transition-colors { transition-property: color, background-color, border-color; }
.duration-200 { transition-duration: 200ms; }
```

## 6. JavaScript Implementation Strategy

### 6.1 Navigation System
```javascript
// Navigation dropdown management
class NavigationManager {
  constructor() {
    this.activeDropdown = null;
    this.isScrolled = false;
    this.init();
  }

  init() {
    this.setupDropdowns();
    this.setupScrollListener();
    this.setupKeyboardNavigation();
    this.setupMobileMenu();
  }

  setupDropdowns() {
    // Handle mouse enter/leave for desktop
    // Handle click for mobile
    // Manage dropdown visibility with CSS classes
  }

  setupScrollListener() {
    // Add/remove scrolled class for header shadow
  }

  setupKeyboardNavigation() {
    // ESC key to close dropdowns
    // Tab navigation support
  }

  setupMobileMenu() {
    // Hamburger menu toggle
    // Mobile-specific navigation
  }
}
```

### 6.2 Smooth Scrolling
```javascript
// Smooth scroll for internal links
function setupSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}
```

### 6.3 Form Handling
```javascript
// Contact form validation and submission
class FormHandler {
  constructor() {
    this.forms = document.querySelectorAll('form');
    this.init();
  }

  init() {
    this.forms.forEach(form => {
      form.addEventListener('submit', this.handleSubmit.bind(this));
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    // Validate form data
    if (this.validateForm(form)) {
      // Submit form data (to email or external service)
      this.submitForm(formData);
    }
  }

  validateForm(form) {
    // Implement validation logic
    return true;
  }

  submitForm(formData) {
    // Submit to form handler endpoint
    // Show success/error messages
  }
}
```

## 7. Asset Management

### 7.1 Image Optimization
- Convert Next.js Image components to standard img tags with srcset
- Optimize images for web (WebP format where supported)
- Implement lazy loading for below-fold images
- Provide fallbacks for older browsers

### 7.2 Font Loading
- Self-host Inter font files
- Implement font-display: swap for better performance
- Provide system font fallbacks
- Optimize font loading with preload hints

### 7.3 SVG Optimization
- Inline critical SVGs (like the globe background)
- Optimize SVG file sizes
- Implement SVG sprite system for icons

## 8. SEO and Meta Tags

### 8.1 Static Meta Tags
Each HTML file will include:
```html
<head>
  <title>Lucent - Enterprise Cybersecurity Solutions | Odint Technologies</title>
  <meta name="description" content="Lucent provides comprehensive cybersecurity solutions including digital risk protection, threat intelligence, and enterprise security for modern organizations.">
  <meta name="keywords" content="cybersecurity, digital risk protection, threat intelligence, enterprise security, Odint Technologies, Lucent">
  <meta name="author" content="Odint Technologies Sdn Bhd">
  
  <!-- Open Graph tags -->
  <meta property="og:title" content="Lucent - Enterprise Cybersecurity Solutions">
  <meta property="og:description" content="Comprehensive cybersecurity solutions for modern enterprises">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Lucent by Odint Technologies">
  
  <!-- Canonical URLs -->
  <link rel="canonical" href="https://lucent.odint.tech/">
  
  <!-- Structured Data -->
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Odint Technologies",
    "url": "https://lucent.odint.tech",
    "logo": "https://lucent.odint.tech/images/lucent-logo-v3.png"
  }
  </script>
</head>
```

### 8.2 Sitemap Generation
- Manual XML sitemap creation
- Include all 50+ pages
- Update lastmod dates during deployment
- Submit to search engines

## 9. Performance Optimization

### 9.1 Critical CSS
- Inline critical CSS for above-fold content
- Load remaining CSS asynchronously
- Minimize render-blocking resources

### 9.2 JavaScript Loading
- Defer non-critical JavaScript
- Load scripts at the end of body
- Implement code splitting for large JS files

### 9.3 Caching Strategy
- Set appropriate cache headers for static assets
- Implement cache busting for updated files
- Use CDN for asset delivery if available

## 10. Testing Strategy

### 10.1 Cross-Browser Testing
- Test on Chrome, Firefox, Safari, Edge
- Ensure IE11 compatibility for enterprise users
- Mobile browser testing (iOS Safari, Chrome Android)

### 10.2 Accessibility Testing
- WCAG 2.2 AA compliance validation
- Screen reader testing (NVDA, JAWS, VoiceOver)
- Keyboard navigation testing
- Color contrast validation

### 10.3 Performance Testing
- Page load speed optimization
- Lighthouse performance audits
- Mobile performance testing
- Network throttling tests

## 11. Deployment Considerations

### 11.1 Static Hosting Options
- **Apache/Nginx**: Traditional web server deployment
- **AWS S3 + CloudFront**: Scalable CDN deployment
- **GitHub Pages**: Free hosting for static sites
- **Netlify/Vercel**: Modern static site hosting

### 11.2 Build Process
- No build step required (pure static files)
- Optional: Minify CSS and JavaScript
- Optional: Optimize images during deployment
- Optional: Generate critical CSS

### 11.3 Environment Configuration
- Single environment (no dev/prod distinction needed)
- Environment variables handled via JavaScript configuration
- API endpoints configured in JavaScript files
