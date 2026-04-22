// Tryambakam OASIS - Main Application Component
import { Component } from './base/Component';
import { HeroSection } from './sections/HeroSection';
import { SectionData, AppConfig } from '@/types';

export class App extends Component {
  private sections: Component[] = [];
  private config: AppConfig;

  constructor(config: AppConfig) {
    super({ id: 'app' });
    this.config = config;
  }

  protected createElement(): HTMLElement {
    const app = document.createElement('main');
    app.className = 'app';
    return app;
  }

  protected renderContent(): void {
    // Render all sections
    this.sections.forEach(section => {
      this.element.appendChild(section.getElement());
    });
    
    // Add footer
    import('./sections/Footer').then(({ Footer }) => {
      const footer = new Footer();
      this.element.appendChild(footer.getElement());
    });
  }

  protected async onInit(): Promise<void> {
    await this.setupSections();
    this.initSmoothScrolling();
    this.loadFonts();
  }

  private async setupSections(): Promise<void> {
    // Import ContentSection first
    const { ContentSection } = await import('./sections/ContentSection');

    const sectionsData: SectionData[] = [
      {
        id: 'hero',
        title: 'TRYAMBAKAM OASIS',
        titleUp: '',
        titleDown: '',
        subtitle: '',
        content: ''
      },
      {
        id: 'witness-yourself',
        title: 'Witness Yourself',
        titleUp: 'Witness',
        titleDown: 'Yourself',
        content: "You're not your thoughts—you're the infinite space watching them dance like cosmic memes in an interdimensional play.",
        layout: 1,
        svgData: {
          width: 896,
          height: 1344,
          viewBox: '0 0 896 1344',
          filterId: 'displacementFilter',
          filterDef: `<filter id="displacementFilter"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'circleMask',
          maskDef: `<mask id="circleMask"><circle cx="50%" cy="50%" r="0" data-value-final="820" fill="white" class="mask" style="filter: url(#displacementFilter)"/></mask>`,
          imageHref: 'img/1.jpg'
        }
      },
      {
        id: 'self-integration',
        title: 'Self Integration',
        titleUp: 'Self',
        titleDown: 'Integration',
        content: 'Reality is just the Form of Consciousness having a laugh at its own reflection—and somehow, that\'s the most beautiful thing there is.',
        layout: 2,
        svgData: {
          width: 1000,
          height: 450,
          viewBox: '0 0 1000 450',
          filterId: 'displacementFilter2',
          filterDef: `<filter id="displacementFilter2"><feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" result="displacement" scale="100" xChannelSelector="R" yChannelSelector="G"/><feMorphology operator="dilate" radius="2" result="morph" in="displacement"/></filter>`,
          maskId: 'circleMask2',
          maskDef: `<mask id="circleMask2"><circle cx="50%" cy="50%" r="0" data-value-final="950" fill="white" class="mask" style="filter: url(#displacementFilter2)"/></mask>`,
          imageHref: 'img/2.jpg'
        }
      },
      {
        id: 'three-pillars',
        title: 'Three Pillars',
        titleUp: 'Three',
        titleDown: 'Pillars',
        content: 'We\'re all stuck in recursive patterns until compassion breaks the loop—turns out, loving yourself is the ultimate cheat code.',
        layout: 3,
        svgData: {
          width: 1000,
          height: 560,
          viewBox: '0 0 1000 560',
          filterId: 'displacementFilter3',
          filterDef: `<filter id="displacementFilter3"><feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="80" result="displacement" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'pathMask',
          maskDef: `<mask id="pathMask"><path d="M 0 280 Q 500 280 1000 280 Q 500 280 0 280" data-value-final="M 0 280 Q 500 800 1000 280 Q 500 -200 0 280" fill="white" class="mask" style="filter: url(#displacementFilter3)"/></mask>`,
          imageHref: 'img/3.jpg'
        }
      },
      {
        id: 'thirteen-engines',
        title: 'Thirteen Engines',
        titleUp: 'Thirteen',
        titleDown: 'Engines',
        content: 'Your witness isn\'t some mystical bullshit—it\'s the alchemical transformation of leaden patterns into golden awareness, and that shit\'s real.',
        layout: 4,
        svgData: {
          width: 1400,
          height: 560,
          viewBox: '0 0 1400 560',
          filterId: 'displacementFilter4',
          filterDef: `<filter id="displacementFilter4"><feTurbulence type="fractalNoise" baseFrequency="0.5" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'circleMask4',
          maskDef: `<mask id="circleMask4"><circle cx="50%" cy="50%" r="0" data-value-final="770" fill="white" class="mask" style="filter: url(#displacementFilter4)"/></mask>`,
          imageHref: 'img/4.jpg'
        }
      },
      {
        id: 'somatic-canticles',
        title: 'Somatic Canticles',
        titleUp: 'Somatic',
        titleDown: 'Canticles',
        content: 'Stop trying to control the river—dive in, become water, and remember: even Rick Sanchez needs a Morty to witness his madness.',
        layout: 5,
        svgData: {
          width: 680,
          height: 920,
          viewBox: '0 0 680 920',
          filterId: 'displacementFilter5',
          filterDef: `<filter id="displacementFilter5"><feTurbulence type="fractalNoise" baseFrequency="0.1" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="150" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'circleMask5',
          maskDef: `<mask id="circleMask5"><circle cx="50%" cy="50%" r="0" data-value-final="580" fill="white" class="mask" style="filter: url(#displacementFilter5)"/></mask>`,
          imageHref: 'img/5.jpg'
        }
      },
      {
        id: 'decision-oracle',
        title: 'Decision Oracle',
        titleUp: 'Decision',
        titleDown: 'Oracle',
        content: 'Plato\'s cave was just the beta version—now you\'re upgrading to full awareness, where every shadow becomes light and every fear becomes love.',
        layout: 6,
        svgData: {
          width: 1000,
          height: 1000,
          viewBox: '0 0 1000 1000',
          filterId: 'displacementFilter6',
          filterDef: `<filter id="displacementFilter6"><feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" result="displacement" scale="150" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur in="displacement" stdDeviation="10"/></filter>`,
          maskId: 'circleMask6',
          maskDef: `<mask id="circleMask6"><circle cx="50%" cy="50%" r="0" data-value-final="720" fill="white" class="mask" style="filter: url(#displacementFilter6)"/></mask>`,
          imageHref: 'img/6.jpg'
        }
      },
      {
        id: 'witness-agents',
        title: 'Witness Agents',
        titleUp: 'Witness',
        titleDown: 'Agents',
        content: 'Structure meets chaos, discipline dances with flow—because even the wisest sage needs a cosmic sidekick to keep them grounded.',
        layout: 8,
        svgData: {
          width: 1000,
          height: 1000,
          viewBox: '0 0 1000 1000',
          filterId: 'displacementFilter8',
          filterDef: `<filter id="displacementFilter8"><feTurbulence type="fractalNoise" baseFrequency="0.08" numOctaves="4" result="noise" seed="5"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="80" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'spiralMask',
          maskDef: `<mask id="spiralMask"><path d="M 500 500 L 500 500" data-value-final="M 500 500 Q 650 350 800 500 Q 650 650 500 800 Q 350 650 200 500 Q 350 350 500 200 Q 700 300 850 500 Q 700 700 500 900 Q 300 700 150 500 Q 300 300 500 100 Q 750 250 900 500 Q 750 750 500 1000 Q 250 750 100 500 Q 250 250 500 0" fill="white" class="mask" style="filter: url(#displacementFilter8)"/></mask>`,
          imageHref: 'img/1.jpg'
        }
      },
      {
        id: 'initiation-protocols',
        title: 'Initiation Protocols',
        titleUp: 'Initiation',
        titleDown: 'Protocols',
        content: 'Turn your morning routine into alchemical ritual—where breath becomes code, attention becomes currency, and every micro-moment transforms lead into gold.',
        layout: 9,
        svgData: {
          width: 1400,
          height: 600,
          viewBox: '0 0 1400 600',
          filterId: 'displacementFilter9',
          filterDef: `<filter id="displacementFilter9"><feTurbulence type="fractalNoise" baseFrequency="0.4 0.01" numOctaves="2" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="60" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'sliceMask',
          maskDef: `<mask id="sliceMask"><rect x="0" y="300" width="1400" height="0" data-value-final="600" fill="white" class="mask" style="filter: url(#displacementFilter9)"/></mask>`,
          imageHref: 'img/2.jpg'
        }
      },
      {
        id: 'infinite-treasure',
        title: 'Infinite Treasure',
        titleUp: 'Infinite',
        titleDown: 'Treasure',
        content: 'The treasure isn\'t the answer—it\'s the question that makes your soul do that weird little dance between infinite possibilities and compassionate curiosity.',
        layout: 10,
        svgData: {
          width: 900,
          height: 1200,
          viewBox: '0 0 900 1200',
          filterId: 'displacementFilter10',
          filterDef: `<filter id="displacementFilter10"><feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="5" result="noise" seed="10"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'blobMask',
          maskDef: `<mask id="blobMask"><path d="M 450 600 Q 450 600 450 600 Q 450 600 450 600 Q 450 600 450 600 Q 450 600 450 600 Z" data-value-final="M 450 200 Q 650 300 700 600 Q 650 900 450 1000 Q 250 900 200 600 Q 250 300 450 200 Z" fill="white" class="mask" style="filter: url(#displacementFilter10)"/></mask>`,
          imageHref: 'img/5.jpg'
        }
      },
      {
        id: 'the-apothecary',
        title: 'The Apothecary',
        titleUp: 'The',
        titleDown: 'Apothecary',
        content: 'Transform leaden reality into golden awareness—one sacred molecule, one resonant frequency, one compassionate breath at a time.',
        layout: 11,
        svgData: {
          width: 1200,
          height: 800,
          viewBox: '0 0 1200 800',
          filterId: 'displacementFilter11',
          filterDef: `<filter id="displacementFilter11"><feTurbulence type="fractalNoise" baseFrequency="0.6" numOctaves="1" result="noise" seed="7"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'diamondMask',
          maskDef: `<mask id="diamondMask"><polygon points="600,400" data-value-final="600,50 1050,400 600,750 150,400" fill="white" class="mask" style="filter: url(#displacementFilter11)"/></mask>`,
          imageHref: 'img/3.jpg'
        }
      },
      {
        id: 'the-first-rule',
        title: 'The First Rule',
        titleUp: 'The First',
        titleDown: 'Rule',
        content: 'You are the code, the coder, the runtime—but first, observe without becoming the observed, because self-compassion is the only debugger that actually works.',
        layout: 12,
        svgData: {
          width: 1000,
          height: 1000,
          viewBox: '0 0 1000 1000',
          filterId: 'displacementFilter12',
          filterDef: `<filter id="displacementFilter12"><feTurbulence type="fractalNoise" baseFrequency="0.12" numOctaves="3" result="noise" seed="12"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="90" xChannelSelector="R" yChannelSelector="G"/><feGaussianBlur in="SourceGraphic" stdDeviation="2"/></filter>`,
          maskId: 'burstMask',
          maskDef: `<mask id="burstMask"><ellipse cx="30%" cy="30%" rx="0" ry="0" data-value-final="450" data-value-final-y="500" fill="white" class="mask" style="filter: url(#displacementFilter12)"/></mask>`,
          imageHref: 'img/6.jpg'
        }
      },
      {
        id: 'begin-journey',
        title: 'Begin Journey',
        titleUp: 'Begin',
        titleDown: 'Journey',
        content: 'The journey begins where infinite space meets infinite compassion—welcome to the recursive loop of witnessing, where every moment is both the question and the answer.',
        layout: 13,
        svgData: {
          width: 1400,
          height: 560,
          viewBox: '0 0 1400 560',
          filterId: 'displacementFilter13',
          filterDef: `<filter id="displacementFilter13"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="1" result="noise"/><feDisplacementMap in="SourceGraphic" in2="noise" scale="120" xChannelSelector="R" yChannelSelector="G"/></filter>`,
          maskId: 'circleMask13',
          maskDef: `<mask id="circleMask13"><circle cx="50%" cy="50%" r="0" data-value-final="770" fill="white" class="mask" style="filter: url(#displacementFilter13)"/></mask>`,
          imageHref: 'img/7.jpg'
        }
      }
    ];

    // Create and add all sections synchronously
    sectionsData.forEach((data) => {
      let section: Component;

      if (data.id === 'hero') {
        section = new HeroSection(data);
      } else {
        section = new ContentSection(data);
      }

      this.sections.push(section);
      this.element.appendChild(section.getElement());
    });
  }

  private async initSmoothScrolling(): Promise<void> {
    try {
      const { Lenis } = await import('lenis');
      const lenis = new Lenis({
        duration: 1.2,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false
      });

      function raf(time: number): void {
        lenis.raf(time);
        requestAnimationFrame(raf);
      }

      requestAnimationFrame(raf);
    } catch (error) {
      console.warn('Lenis not available, using native scroll');
    }
  }

  private loadFonts(): void {
    // Load Typekit fonts
    if (typeof window !== 'undefined') {
      const script = document.createElement('script');
      script.src = 'https://use.typekit.net/qsy7khk.js';
      script.onload = () => {
        if ((window as any).Typekit) {
          (window as any).Typekit.load({ async: true });
        }
      };
      document.head.appendChild(script);
    }
  }

  destroy(): void {
    this.sections.forEach(section => section.destroy());
    super.destroy();
  }
}
