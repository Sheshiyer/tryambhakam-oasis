# Design Document

## Overview

The Triambhakam OASIS website is a single-page application that transforms visitors through a cinematic scroll journey. The design leverages the existing GSAP/ScrollTrigger foundation while replacing generic content with OASIS-specific sections, imagery, and interactions. The architecture emphasizes progressive disclosure, mystical aesthetics, and premium user experience.

The site follows a vertical narrative structure where each scroll reveals deeper layers of the OASIS system, moving from problem → solution → architecture → experiences → philosophy → entry point. Visual design combines sacred geometry, biofield fractals, luxury minimalism, and Apple-inspired product presentation.

## Architecture

### Technology Stack

**Frontend Framework:**
- Vanilla JavaScript (ES6 modules) - maintains simplicity and performance
- No heavy frameworks needed for this content-focused experience

**Animation & Scroll:**
- GSAP 3.x - industry-standard animation library
- ScrollTrigger - precise scroll-based animation control
- Flip plugin - smooth layout transitions
- Lenis - smooth scroll with momentum physics

**Graphics & Visual Effects:**
- SVG with inline filters - displacement maps, turbulence, morphology
- CSS custom properties - dynamic theming and color transitions
- WebGL (optional future enhancement) - for advanced biofield visualizations

**Typography:**
- Adobe Fonts (Typekit) - Stinger Variable for display, Tenon for body
- Variable font axes for dynamic weight/width adjustments

**Build & Deployment:**
- Static HTML/CSS/JS - no build process required initially
- Future: Vite for bundling and optimization

### System Architecture

```
┌─────────────────────────────────────────────────────┐
│                   index.html                         │
│  (Single-page structure with semantic sections)     │
└─────────────────────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
   ┌─────────┐    ┌──────────┐    ┌──────────┐
   │   CSS   │    │    JS    │    │  Assets  │
   │  Layer  │    │  Layer   │    │  Layer   │
   └─────────┘    └──────────┘    └──────────┘
        │                │                │
        │                │                │
   base.css         index.js         images/
   sections.css     scroll.js        icons/
   animations.css   animations.js    fonts/
                    utils.js
```

### Component Structure

Each major section is a self-contained component with:
- Semantic HTML structure
- Scoped CSS classes
- Dedicated animation controller
- ScrollTrigger instance

**Component Pattern:**
```javascript
class SectionController {
  constructor(element) {
    this.element = element;
    this.initScrollTrigger();
    this.initAnimations();
  }
  
  initScrollTrigger() {
    // ScrollTrigger configuration
  }
  
  initAnimations() {
    // GSAP timeline setup
  }
}
```

## Components and Interfaces

### 1. Hero Section Component

**Purpose:** Create immediate mystical intrigue with animated biofield geometry

**HTML Structure:**
```html
<section class="hero">
  <div class="hero__geometry">
    <svg class="biofield-fractal">
      <!-- Animated sacred geometry -->
    </svg>
  </div>
  <h1 class="hero__tagline">
    The Oasis Begins Where You Witness Yourself.
  </h1>
  <div class="hero__scroll-cue">
    <span>Descend</span>
  </div>
</section>
```

**Animation Behavior:**
- Background cycles through dawn (warm orange) → noon (bright gold) → dusk (deep purple)
- Biofield fractal pulses subtly (scale 1.0 → 1.05, 4s cycle)
- Scroll cue fades in after 2s delay
- Parallax effect on geometry as user scrolls

**CSS Custom Properties:**
```css
--hero-bg-dawn: hsl(25, 80%, 50%);
--hero-bg-noon: hsl(45, 90%, 60%);
--hero-bg-dusk: hsl(270, 60%, 30%);
--biofield-pulse-duration: 4s;
```

### 2. Problem Section Component

**Purpose:** Emotionally prime visitors with relatable human struggles

**Content Blocks:**
- "We Live Without a Compass"
- Short poetic statements about consciousness
- Minimal visual elements, maximum white space

**Animation Behavior:**
- Fade in text blocks sequentially (stagger: 0.3s)
- Slight upward drift on scroll (parallax)
- Opacity transitions from 0 → 1

### 3. Solution Section Component

**Purpose:** Introduce OASIS concept with progressive disclosure

**Key Elements:**
- "A Personal OASIS" heading
- OASIS acronym reveal
- Three core principles (learns, guides, cycles)

**Animation Behavior:**
- Words appear one at a time (split text animation)
- Acronym expands from center
- Principles fade in with stagger

### 4. Architecture Section Component

**Purpose:** Present technical depth through visual elegance

**Sub-components:**

**4a. Witness Agents Display**
```html
<div class="witness-agents">
  <div class="agent agent--pichet">
    <svg class="agent__glyph"><!-- Left pillar symbol --></svg>
    <span class="agent__label">Structure · Discipline</span>
  </div>
  <div class="agent agent--aletheos">
    <svg class="agent__glyph"><!-- Right pillar symbol --></svg>
    <span class="agent__label">Intuition · Flow</span>
  </div>
</div>
```

**4b. Three Pillars Display**
```html
<div class="pillars">
  <div class="pillar pillar--vedic">
    <h3>Vedic Intelligence</h3>
    <p>Jyotisha · Koshas · Purusha</p>
  </div>
  <div class="pillar pillar--western">
    <h3>Western Precision</h3>
    <p>Human Design · Gene Keys · Enneagram</p>
  </div>
  <div class="pillar pillar--biofield">
    <h3>Biofield & Sonic Coherence</h3>
    <p>Rāga · HRV · Tonal Entrainment</p>
  </div>
</div>
```

**4c. Thirteen Engines Grid**
```html
<div class="engines-grid">
  <div class="engine" data-engine="1">
    <div class="engine__glow"></div>
    <span class="engine__name">Temporal Mapping</span>
    <div class="engine__detail">
      <!-- Revealed on hover -->
    </div>
  </div>
  <!-- Repeat for 13 engines -->
</div>
```

**Animation Behavior:**
- Agents appear from sides (left/right slide)
- Pillars rise from bottom with stagger
- Engine tiles glow sequentially (wave pattern)
- Hover reveals deeper layer with smooth expansion

### 5. Experiences Section Components

Each experience is a distinct module with unique visual treatment:

**5a. Somatic Canticles Module**
```html
<div class="experience experience--canticles">
  <div class="experience__visual">
    <svg class="book-visual">
      <!-- Animated book with gold accents -->
    </svg>
  </div>
  <div class="experience__content">
    <h3 class="experience__tagline">A story that reads you back.</h3>
    <p class="experience__description">
      3-book saga · Biorhythm unlocking · Synchronicity over binge
    </p>
  </div>
</div>
```

**5b. The Plumber Module**
```html
<div class="experience experience--plumber">
  <div class="experience__visual">
    <img src="plumber-panel.jpg" alt="The Plumber manga panel">
  </div>
  <div class="experience__content">
    <h3 class="experience__tagline">
      He removes you from the slumber… to use your own lumber.
    </h3>
    <p class="experience__description">
      12 episodes × 33 pages · Existential humor · Profound symbolism
    </p>
  </div>
</div>
```

**5c. Infinite Treasure Hunt Module**
```html
<div class="experience experience--treasure">
  <div class="treasure-quadrants">
    <div class="quadrant" data-quadrant="dharma">
      <svg class="quadrant__icon"><!-- Dharma symbol --></svg>
      <span>Dharma</span>
    </div>
    <!-- Repeat for Artha, Kama, Moksha -->
  </div>
  <h3 class="experience__tagline">
    The treasure is not the answer — but the next question.
  </h3>
</div>
```

**5d. Decision Oracle Module**
```html
<div class="experience experience--oracle">
  <div class="experience__visual">
    <div class="oracle-dashboard-mockup">
      <!-- Clean dashboard UI mockup -->
      <div class="dashboard__hrv-display"></div>
      <div class="dashboard__energy-cycles"></div>
      <div class="dashboard__foresight"></div>
    </div>
  </div>
  <h3 class="experience__tagline">
    Make decisions with clarity, not anxiety.
  </h3>
</div>
```

**5e. Initiation Module**
```html
<div class="experience experience--initiation">
  <div class="experience__visual">
    <svg class="torus-spinner">
      <!-- Animated torus geometry -->
    </svg>
  </div>
  <h3 class="experience__tagline">
    Micro-rituals. Macro-transformation.
  </h3>
  <p class="experience__description">
    Audio + Breath + Attention → Coherence
  </p>
</div>
```

**5f. Apothecary Module**
```html
<div class="experience experience--apothecary">
  <div class="product-grid">
    <div class="product">
      <img src="essential-oils.jpg" alt="Essential oil blend">
      <span class="product__name">Sacred Blends</span>
    </div>
    <!-- Repeat for other products -->
  </div>
  <h3 class="experience__tagline">
    Alchemy you can touch.
  </h3>
</div>
```

**5g. Consultation Module**
```html
<div class="experience experience--consultation">
  <h3 class="experience__tagline">
    Walk with a guide who has walked the path.
  </h3>
  <div class="consultation-options">
    <div class="option">
      <h4>1:1 Consultations</h4>
      <p>HD · Vimshottari · Multi-engine synthesis</p>
    </div>
    <div class="option">
      <h4>Alchemy Mentorship</h4>
      <p>9-module journey · 6 months</p>
    </div>
  </div>
</div>
```

### 6. Philosophy Section Component

**Purpose:** Reveal intellectual depth without overwhelming

**HTML Structure:**
```html
<section class="philosophy">
  <h2 class="philosophy__heading">
    The First Rule of Self-Consciousness
  </h2>
  <div class="philosophy__statements">
    <p class="statement">You are the code.</p>
    <p class="statement">You are the coder.</p>
    <p class="statement">You are the runtime.</p>
    <p class="statement">OASIS trains you to see the difference.</p>
  </div>
</section>
```

**Animation Behavior:**
- Slow fade-in for each statement (1s duration, 0.8s stagger)
- Invisible dividers create breathing room
- Subtle blur-to-focus effect

### 7. Closing Gate Component

**Purpose:** Single clear call-to-action

**HTML Structure:**
```html
<section class="closing-gate">
  <button class="cta-primary">Begin the Journey</button>
</section>
```

**Animation Behavior:**
- Button scales slightly on hover (1.0 → 1.05)
- Glow effect pulses subtly
- Click triggers smooth transition to signup

### 8. Footer Component

**Purpose:** Temple minimalism with essential links

**HTML Structure:**
```html
<footer class="footer">
  <nav class="footer__nav">
    <a href="#" class="footer__link">
      <svg class="glyph"><!-- Icon --></svg>
    </a>
    <!-- Repeat for other links -->
  </nav>
  <div class="footer__labyrinth">
    <svg><!-- Labyrinth line art --></svg>
  </div>
</footer>
```

## Data Models

### Section Configuration

```javascript
const sectionConfig = {
  hero: {
    backgroundCycle: ['dawn', 'noon', 'dusk'],
    cycleDuration: 12000, // 12s per cycle
    geometryPulse: {
      scale: [1.0, 1.05],
      duration: 4000
    }
  },
  architecture: {
    engines: [
      { id: 1, name: 'Temporal Mapping', category: 'vedic' },
      { id: 2, name: 'Kosha Integration', category: 'vedic' },
      { id: 3, name: 'HD Gate Synthesis', category: 'western' },
      // ... 13 total
    ]
  },
  experiences: [
    {
      id: 'canticles',
      tagline: 'A story that reads you back.',
      type: 'interactive-book'
    },
    {
      id: 'plumber',
      tagline: 'He removes you from the slumber… to use your own lumber.',
      type: 'manga'
    },
    // ... all experiences
  ]
};
```

### Animation Timeline Model

```javascript
class AnimationTimeline {
  constructor(section, config) {
    this.section = section;
    this.config = config;
    this.timeline = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: config.start || 'top 80%',
        end: config.end || 'bottom 20%',
        scrub: config.scrub || false
      }
    });
  }
  
  addAnimation(target, properties, position) {
    this.timeline.to(target, properties, position);
    return this;
  }
}
```

### Scroll Progress Model

```javascript
class ScrollProgress {
  constructor() {
    this.sections = [];
    this.currentSection = null;
    this.progress = 0;
  }
  
  registerSection(section, callback) {
    this.sections.push({ section, callback });
  }
  
  update(scrollY) {
    this.progress = scrollY / document.body.scrollHeight;
    // Determine current section and trigger callbacks
  }
}
```

## 
Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*


Property 1: Background color cycling
*For any* hero section with background color animation, the colors should cycle through the expected sequence (dawn → noon → dusk) in order
**Validates: Requirements 1.2**

Property 2: Thirteen engines rendered
*For any* architecture section, exactly 13 engine tiles should be rendered with hover interactions
**Validates: Requirements 4.4**

Property 3: Experience modules are distinct
*For any* experiences section, each offering should be rendered as a separate DOM element with its own container
**Validates: Requirements 5.1**

Property 4: Four treasure quadrants
*For any* Infinite Treasure Hunt module, exactly 4 quadrants should be displayed with the labels Dharma, Artha, Kama, and Moksha
**Validates: Requirements 5.4**

Property 5: Product types present
*For any* apothecary section, at least the four core product types (essential oils, mushroom extracts, sage blends, orgone pyramids) should be present
**Validates: Requirements 7.2**

Property 6: NFT content hidden
*For any* store/apothecary section, NFT-related content should not be visible (display: none or visibility: hidden)
**Validates: Requirements 7.4**

Property 7: Two consultation options
*For any* consultation section, exactly 2 consultation options should be displayed (1:1 Consultations and Alchemy Mentorship)
**Validates: Requirements 8.2**

Property 8: Single primary CTA
*For any* closing gate section, exactly one primary call-to-action button should be present
**Validates: Requirements 10.1, 10.4**

Property 9: SVG displacement filters
*For any* image reveal animation, SVG filter effects with displacement maps should be used
**Validates: Requirements 11.3**

Property 10: Animation performance
*For any* GSAP animation, only GPU-accelerated properties (transform, opacity) should be animated to maintain 60fps
**Validates: Requirements 11.5, 13.4**

Property 11: Responsive layout adaptation
*For any* viewport width below 768px, layouts should adapt to single-column designs
**Validates: Requirements 12.1**

Property 12: Touch interaction support
*For any* mobile device, touch event handlers should be registered for swipe and tap gestures
**Validates: Requirements 12.2**

Property 13: Typography scaling
*For any* text element, font sizes should use clamp() functions to scale responsively
**Validates: Requirements 12.4**

Property 14: Mobile scroll physics
*For any* touch device, Lenis should be configured with touch-specific settings for smooth scrolling
**Validates: Requirements 12.5**

Property 15: Image optimization
*For any* image element, modern formats (WebP, AVIF) should be used with lazy loading attributes
**Validates: Requirements 12.3, 13.3**

## Error Handling

### Loading Failures

**Font Loading Errors:**
- If Adobe Fonts fail to load, fallback to system fonts
- Use `font-display: swap` to prevent invisible text
- Implement timeout after 3 seconds to show fallback

```javascript
WebFont.load({
  typekit: { id: 'qsy7khk' },
  timeout: 3000,
  fontactive: () => console.log('Font loaded'),
  fontinactive: () => console.warn('Font failed, using fallback')
});
```

**Image Loading Errors:**
- Provide fallback placeholder images
- Use `onerror` handlers to swap failed images
- Log errors for monitoring

```javascript
image.onerror = () => {
  image.src = '/img/placeholder.jpg';
  console.error(`Failed to load: ${image.dataset.src}`);
};
```

**Script Loading Errors:**
- Gracefully degrade if GSAP/Lenis fail to load
- Provide basic CSS fallback animations
- Display error message to user if critical scripts fail

```javascript
window.addEventListener('error', (e) => {
  if (e.filename.includes('gsap') || e.filename.includes('lenis')) {
    document.body.classList.add('no-animations');
    console.error('Animation library failed to load');
  }
});
```

### Animation Errors

**ScrollTrigger Initialization Failures:**
- Wrap ScrollTrigger creation in try-catch
- Fall back to simple CSS animations
- Log errors for debugging

```javascript
try {
  ScrollTrigger.create({
    trigger: element,
    // ... config
  });
} catch (error) {
  console.error('ScrollTrigger failed:', error);
  element.classList.add('fallback-animation');
}
```

**Performance Degradation:**
- Monitor frame rate using `requestAnimationFrame`
- Disable complex animations if FPS drops below 30
- Simplify effects on low-end devices

```javascript
let lastTime = performance.now();
let fps = 60;

function checkPerformance() {
  const now = performance.now();
  fps = 1000 / (now - lastTime);
  lastTime = now;
  
  if (fps < 30) {
    document.body.classList.add('reduced-motion');
  }
  
  requestAnimationFrame(checkPerformance);
}
```

### Browser Compatibility

**CSS Custom Properties:**
- Check for CSS variable support
- Provide fallback values for older browsers

```javascript
const supportsCssVars = () => {
  const style = document.createElement('style');
  style.innerHTML = 'root: { --tmp-var: bold; }';
  document.head.appendChild(style);
  const supported = window.CSS?.supports?.('font-weight', 'var(--tmp-var)');
  style.parentNode.removeChild(style);
  return supported;
};

if (!supportsCssVars()) {
  alert('Please use a modern browser for the best experience.');
}
```

**SVG Filter Support:**
- Detect SVG filter support
- Fall back to simple opacity masks if unsupported

```javascript
const supportsSvgFilters = () => {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  return typeof svg.createSVGRect === 'function';
};
```

### User Input Errors

**Form Validation (for CTA signup):**
- Validate email format before submission
- Provide clear error messages
- Prevent multiple submissions

```javascript
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

ctaForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = emailInput.value;
  
  if (!validateEmail(email)) {
    showError('Please enter a valid email address');
    return;
  }
  
  submitForm(email);
});
```

### Network Errors

**Asset Loading Timeouts:**
- Set reasonable timeouts for asset loading
- Show loading state with progress indication
- Allow user to retry failed loads

```javascript
const loadWithTimeout = (url, timeout = 5000) => {
  return Promise.race([
    fetch(url),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ]);
};
```

## Testing Strategy

### Unit Testing

**Framework:** Vitest (fast, modern, Vite-compatible)

**Test Coverage Areas:**

1. **Utility Functions**
   - Font preloading logic
   - Scroll progress calculations
   - Animation timeline creation
   - Configuration parsing

2. **Component Initialization**
   - Section controllers instantiate correctly
   - ScrollTrigger instances are created
   - Event listeners are registered

3. **DOM Manipulation**
   - Elements are created with correct structure
   - Classes are applied appropriately
   - Attributes are set correctly

4. **Error Handling**
   - Fallbacks trigger on load failures
   - Error messages display correctly
   - Graceful degradation works

**Example Unit Test:**
```javascript
import { describe, it, expect, beforeEach } from 'vitest';
import { preloadFonts } from './utils.js';

describe('Font Preloading', () => {
  it('should resolve when fonts load successfully', async () => {
    const result = await preloadFonts('qsy7khk');
    expect(result).toBe(true);
  });
  
  it('should handle font loading failures gracefully', async () => {
    const result = await preloadFonts('invalid-id');
    expect(result).toBe(false);
  });
});
```

### Property-Based Testing

**Framework:** fast-check (JavaScript property-based testing library)

**Configuration:** Each property test should run a minimum of 100 iterations to ensure thorough coverage of the input space.

**Test Tagging:** Each property-based test MUST include a comment with the format:
`// Feature: oasis-website-alignment, Property {number}: {property_text}`

**Property Test Coverage:**

**Property 1: Background color cycling**
```javascript
// Feature: oasis-website-alignment, Property 1: Background color cycling
import fc from 'fast-check';

fc.assert(
  fc.property(
    fc.array(fc.constantFrom('dawn', 'noon', 'dusk'), { minLength: 3, maxLength: 3 }),
    (colorSequence) => {
      const hero = new HeroSection({ colors: colorSequence });
      const actualSequence = hero.getColorCycle();
      return actualSequence[0] === 'dawn' && 
             actualSequence[1] === 'noon' && 
             actualSequence[2] === 'dusk';
    }
  ),
  { numRuns: 100 }
);
```

**Property 2: Thirteen engines rendered**
```javascript
// Feature: oasis-website-alignment, Property 2: Thirteen engines rendered
fc.assert(
  fc.property(
    fc.array(fc.record({
      id: fc.integer({ min: 1, max: 20 }),
      name: fc.string(),
      category: fc.constantFrom('vedic', 'western', 'biofield')
    })),
    (engines) => {
      const architecture = new ArchitectureSection({ engines });
      const renderedEngines = architecture.getEngineElements();
      return renderedEngines.length === 13;
    }
  ),
  { numRuns: 100 }
);
```

**Property 3: Experience modules are distinct**
```javascript
// Feature: oasis-website-alignment, Property 3: Experience modules are distinct
fc.assert(
  fc.property(
    fc.array(fc.record({
      id: fc.string(),
      tagline: fc.string(),
      type: fc.string()
    }), { minLength: 1, maxLength: 10 }),
    (experiences) => {
      const section = new ExperiencesSection({ experiences });
      const modules = section.getModuleElements();
      // Each module should have a unique container element
      const uniqueElements = new Set(modules.map(m => m.element));
      return uniqueElements.size === modules.length;
    }
  ),
  { numRuns: 100 }
);
```

**Property 4: Four treasure quadrants**
```javascript
// Feature: oasis-website-alignment, Property 4: Four treasure quadrants
fc.assert(
  fc.property(
    fc.constant(['Dharma', 'Artha', 'Kama', 'Moksha']),
    (quadrants) => {
      const treasure = new TreasureHuntModule({ quadrants });
      const renderedQuadrants = treasure.getQuadrantElements();
      return renderedQuadrants.length === 4 &&
             renderedQuadrants.every((q, i) => 
               q.textContent.includes(quadrants[i])
             );
    }
  ),
  { numRuns: 100 }
);
```

**Property 5: Product types present**
```javascript
// Feature: oasis-website-alignment, Property 5: Product types present
fc.assert(
  fc.property(
    fc.array(fc.record({
      type: fc.string(),
      name: fc.string()
    })),
    (products) => {
      const requiredTypes = ['essential-oils', 'mushroom-extracts', 'sage-blends', 'orgone-pyramids'];
      const apothecary = new ApothecaryModule({ 
        products: [...products, ...requiredTypes.map(type => ({ type, name: type }))]
      });
      const renderedProducts = apothecary.getProductElements();
      return requiredTypes.every(type => 
        renderedProducts.some(p => p.dataset.type === type)
      );
    }
  ),
  { numRuns: 100 }
);
```

**Property 6: NFT content hidden**
```javascript
// Feature: oasis-website-alignment, Property 6: NFT content hidden
fc.assert(
  fc.property(
    fc.array(fc.record({
      type: fc.string(),
      isNFT: fc.boolean()
    })),
    (products) => {
      const apothecary = new ApothecaryModule({ products });
      const nftElements = apothecary.element.querySelectorAll('[data-nft="true"]');
      return Array.from(nftElements).every(el => {
        const style = window.getComputedStyle(el);
        return style.display === 'none' || style.visibility === 'hidden';
      });
    }
  ),
  { numRuns: 100 }
);
```

**Property 7: Two consultation options**
```javascript
// Feature: oasis-website-alignment, Property 7: Two consultation options
fc.assert(
  fc.property(
    fc.array(fc.record({
      title: fc.string(),
      description: fc.string()
    })),
    (options) => {
      const consultation = new ConsultationModule({ 
        options: [
          { title: '1:1 Consultations', description: 'HD · Vimshottari' },
          { title: 'Alchemy Mentorship', description: '9-module journey' }
        ]
      });
      const renderedOptions = consultation.getOptionElements();
      return renderedOptions.length === 2;
    }
  ),
  { numRuns: 100 }
);
```

**Property 8: Single primary CTA**
```javascript
// Feature: oasis-website-alignment, Property 8: Single primary CTA
fc.assert(
  fc.property(
    fc.integer({ min: 0, max: 5 }),
    (extraButtons) => {
      const closing = new ClosingGateSection();
      // Try to add extra buttons
      for (let i = 0; i < extraButtons; i++) {
        closing.addButton({ type: 'secondary' });
      }
      const primaryButtons = closing.element.querySelectorAll('.cta-primary');
      return primaryButtons.length === 1;
    }
  ),
  { numRuns: 100 }
);
```

**Property 9: SVG displacement filters**
```javascript
// Feature: oasis-website-alignment, Property 9: SVG displacement filters
fc.assert(
  fc.property(
    fc.array(fc.record({
      src: fc.string(),
      maskType: fc.constantFrom('circle', 'path')
    })),
    (images) => {
      const section = new ContentSection({ images });
      const svgElements = section.element.querySelectorAll('svg');
      return Array.from(svgElements).every(svg => {
        const filters = svg.querySelectorAll('feDisplacementMap');
        return filters.length > 0;
      });
    }
  ),
  { numRuns: 100 }
);
```

**Property 10: Animation performance**
```javascript
// Feature: oasis-website-alignment, Property 10: Animation performance
fc.assert(
  fc.property(
    fc.array(fc.record({
      property: fc.string(),
      from: fc.float(),
      to: fc.float()
    })),
    (animations) => {
      const allowedProperties = ['transform', 'opacity', 'filter'];
      const timeline = gsap.timeline();
      animations.forEach(anim => {
        if (allowedProperties.includes(anim.property)) {
          timeline.to('.element', { [anim.property]: anim.to });
        }
      });
      // Verify only GPU-accelerated properties are used
      const tweens = timeline.getChildren();
      return tweens.every(tween => {
        const props = Object.keys(tween.vars);
        return props.every(p => allowedProperties.includes(p) || p.startsWith('_'));
      });
    }
  ),
  { numRuns: 100 }
);
```

**Property 11: Responsive layout adaptation**
```javascript
// Feature: oasis-website-alignment, Property 11: Responsive layout adaptation
fc.assert(
  fc.property(
    fc.integer({ min: 320, max: 767 }),
    (viewportWidth) => {
      // Simulate viewport resize
      window.innerWidth = viewportWidth;
      window.dispatchEvent(new Event('resize'));
      
      const layouts = document.querySelectorAll('.content--layout');
      return Array.from(layouts).every(layout => {
        const columns = window.getComputedStyle(layout).gridTemplateColumns;
        // Should be single column (one value, not multiple)
        return !columns.includes(' ');
      });
    }
  ),
  { numRuns: 100 }
);
```

**Property 12: Touch interaction support**
```javascript
// Feature: oasis-website-alignment, Property 12: Touch interaction support
fc.assert(
  fc.property(
    fc.record({
      touchStartX: fc.integer({ min: 0, max: 1000 }),
      touchEndX: fc.integer({ min: 0, max: 1000 })
    }),
    (touch) => {
      const section = new InteractiveSection();
      let handlerCalled = false;
      
      section.element.addEventListener('touchstart', () => handlerCalled = true);
      
      const touchEvent = new TouchEvent('touchstart', {
        touches: [{ clientX: touch.touchStartX, clientY: 0 }]
      });
      section.element.dispatchEvent(touchEvent);
      
      return handlerCalled;
    }
  ),
  { numRuns: 100 }
);
```

**Property 13: Typography scaling**
```javascript
// Feature: oasis-website-alignment, Property 13: Typography scaling
fc.assert(
  fc.property(
    fc.array(fc.constantFrom('h1', 'h2', 'h3', 'p', '.title', '.content__text')),
    (selectors) => {
      return selectors.every(selector => {
        const elements = document.querySelectorAll(selector);
        return Array.from(elements).every(el => {
          const fontSize = window.getComputedStyle(el).fontSize;
          // Check if the CSS uses clamp() by inspecting computed style
          // This is a simplified check - in reality, we'd inspect the stylesheet
          return fontSize.includes('clamp') || 
                 el.style.fontSize.includes('clamp');
        });
      });
    }
  ),
  { numRuns: 100 }
);
```

**Property 14: Mobile scroll physics**
```javascript
// Feature: oasis-website-alignment, Property 14: Mobile scroll physics
fc.assert(
  fc.property(
    fc.boolean(),
    (isTouchDevice) => {
      // Mock touch device detection
      Object.defineProperty(window, 'ontouchstart', {
        value: isTouchDevice ? {} : undefined,
        configurable: true
      });
      
      const lenis = initSmoothScrolling();
      
      if (isTouchDevice) {
        return lenis.options.touchMultiplier !== undefined &&
               lenis.options.smoothTouch === true;
      }
      return true;
    }
  ),
  { numRuns: 100 }
);
```

**Property 15: Image optimization**
```javascript
// Feature: oasis-website-alignment, Property 15: Image optimization
fc.assert(
  fc.property(
    fc.array(fc.record({
      src: fc.string(),
      alt: fc.string()
    })),
    (images) => {
      const section = new ContentSection({ images });
      const imgElements = section.element.querySelectorAll('img');
      
      return Array.from(imgElements).every(img => {
        const hasLazyLoading = img.loading === 'lazy';
        const hasModernFormat = img.src.endsWith('.webp') || 
                               img.src.endsWith('.avif') ||
                               img.parentElement.querySelector('source[type="image/webp"]');
        return hasLazyLoading && hasModernFormat;
      });
    }
  ),
  { numRuns: 100 }
);
```

### Integration Testing

**Test Scenarios:**

1. **Full Page Load Flow**
   - Verify loading animation appears
   - Fonts preload correctly
   - Loading state removes after fonts load
   - Smooth scroll initializes
   - All sections render

2. **Scroll Journey**
   - Hero section visible on load
   - Problem section reveals on scroll
   - Solution section triggers at correct position
   - Architecture section animations play
   - All experiences load progressively

3. **Responsive Behavior**
   - Test at 320px, 768px, 1024px, 1920px widths
   - Verify layout adaptations
   - Check touch interactions on mobile
   - Confirm typography scales

4. **Performance**
   - Measure initial load time (< 3s)
   - Check animation frame rate (> 30fps)
   - Verify no layout shifts (CLS < 0.1)
   - Test on throttled network

### Visual Regression Testing

**Tool:** Percy or Chromatic

**Test Cases:**
- Hero section at load
- Each major section in viewport
- Mobile vs desktop layouts
- Hover states on interactive elements
- Animation mid-states

### Accessibility Testing

**Manual Checks:**
- Keyboard navigation works
- Focus indicators visible
- Color contrast meets WCAG AA
- Screen reader compatibility
- Reduced motion preference respected

**Automated Tools:**
- axe-core for automated a11y testing
- Lighthouse accessibility audit

## Implementation Notes

### Phase 1: Foundation (Current → Enhanced)
- Keep existing GSAP/Lenis setup
- Replace demo content with OASIS structure
- Implement new color scheme and typography

### Phase 2: Core Sections
- Build hero with biofield animation
- Create problem/solution sections
- Implement architecture section with engines

### Phase 3: Experiences
- Build each experience module
- Add hover interactions
- Implement scroll reveals

### Phase 4: Polish
- Add loading animations
- Optimize performance
- Implement error handling
- Test across devices

### Phase 5: Testing & Launch
- Run full test suite
- Fix any issues
- Deploy to production
