# SecureX Cybersecurity Application Design Guidelines

## Design Approach
**Reference-Based Approach**: Inspired by CrowdStrike and Norton cybersecurity websites, emphasizing professional dark interfaces with strategic red accents and clear security-focused visual hierarchy.

## Core Design Elements

### A. Color Palette
**Dark Mode Primary (Default)**:
- Primary: 348 92% 52% (#eb1a4e - cybersecurity red)
- Background: 0 0% 8% (#141414 - deep dark)
- Card Background: 30 21% 10% (#1f1611 - warm dark)
- Text: 45 35% 85% (#e8dcc6 - warm light)
- Accent: 42 50% 54% (#c4964d - gold secondary)

**Light Mode**:
- Background: 0 0% 98%
- Card Background: 0 0% 100%
- Text: 0 0% 15%
- Maintain same primary and accent colors

### B. Typography
- **Primary Font**: Poppins (Google Fonts)
- **Hierarchy**: 
  - Hero Headlines: 3xl-4xl, font-bold
  - Section Headlines: 2xl-3xl, font-semibold
  - Body Text: base-lg, font-normal
  - Captions: sm, font-medium

### C. Layout System
**Tailwind Spacing**: Primary units of 4, 8, 12, 16 (p-4, m-8, gap-12, h-16)
- Consistent 0.8rem border radius (rounded-lg equivalent)
- Card-based sections with subtle shadows
- Generous whitespace for professional appearance

### D. Component Library

**Navigation**: 
- Dark header with logo, Help/Services/Get Started buttons
- Smooth scroll behavior to sections
- Dark/light mode toggle

**Homepage Sections**:
1. **Hero**: Bold headline, subtext, primary CTA, background with subtle tech pattern
2. **Features Showcase**: 3-4 cards highlighting audio fraud detection capabilities
3. **Demo Video**: Centered video player with description
4. **Customer Reviews**: Testimonial cards with star ratings and customer photos
5. **Services Overview**: Grid layout of security services with icons

**Audio Interface**:
- Drag-and-drop upload zone with file validation
- Live recording interface with waveform visualization
- Results display with fraud probability scores
- Progress indicators for analysis

**Interactive Elements**:
- Primary buttons: Red background (#eb1a4e)
- Secondary buttons: Outline style with red border
- Cards: Hover elevation with subtle transitions
- Form inputs: Dark styling with red focus states

### E. Visual Treatments

**Gradients**: 
- Hero background: Subtle dark gradient (from #141414 to #1a1a1a)
- Card overlays: Semi-transparent dark overlays on images

**Security Aesthetic**:
- Sharp, angular design elements
- Monospace fonts for technical data display
- Subtle grid patterns in backgrounds
- Professional photography with security themes

## Images
- **Hero Image**: Large cybersecurity-themed background (network security, digital locks, or abstract tech patterns)
- **Feature Icons**: Security shield, audio waveform, AI/ML symbols, real-time monitoring
- **Customer Photos**: Professional headshots for testimonials
- **Demo Video**: Screen recording of fraud detection process
- **Service Images**: Cybersecurity-related stock photography

## Key Design Principles
1. **Trust & Authority**: Dark, professional aesthetic builds credibility
2. **Clear Hierarchy**: Bold headlines guide users through value proposition
3. **Security Focus**: Visual elements reinforce cybersecurity messaging
4. **Accessibility**: High contrast ratios, clear navigation, ARIA compliance
5. **Performance**: Optimized images, efficient CSS, fast loading times

## Responsive Behavior
- Mobile-first approach with breakpoints at sm/md/lg/xl
- Collapsible navigation for mobile
- Stacked card layouts on smaller screens
- Touch-friendly button sizing (min 44px)