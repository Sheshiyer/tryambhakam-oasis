// Tryambakam OASIS - Hero Section Component
import { Section } from '../base/Section';
import { SectionData } from '@/types';

export class HeroSection extends Section {
  private shaderCanvas: HTMLCanvasElement | null = null;

  constructor(data: SectionData) {
    super(data);
  }

  protected createElement(): HTMLElement {
    const section = document.createElement('div');
    section.className = 'intro';
    section.style.position = 'relative';
    section.style.overflow = 'hidden';
    return section;
  }

  protected renderContent(): void {
    // Create shader canvas with explicit styling
    this.shaderCanvas = document.createElement('canvas');
    this.shaderCanvas.id = 'hero-canvas';
    this.shaderCanvas.style.position = 'absolute';
    this.shaderCanvas.style.top = '0';
    this.shaderCanvas.style.left = '0';
    this.shaderCanvas.style.width = '100vw';
    this.shaderCanvas.style.height = '100vh';
    this.shaderCanvas.style.zIndex = '0';
    this.shaderCanvas.style.pointerEvents = 'none';
    this.shaderCanvas.style.backgroundColor = '#0a0a0a'; // Fallback black background
    this.element.appendChild(this.shaderCanvas);

    // Create content wrapper matching archive structure
    const content = document.createElement('div');
    content.className = 'intro__content';
    content.style.position = 'relative';
    content.style.zIndex = '1';

    // Title with three lines: THE, TRYAMBAKAM, OASIS
    const title = document.createElement('h1');
    title.className = 'intro__title';
    
    const titleMain = document.createElement('span');
    titleMain.className = 'intro__title-main';
    titleMain.textContent = 'THE';
    
    const titleBrand1 = document.createElement('span');
    titleBrand1.className = 'intro__title-brand';
    titleBrand1.textContent = 'TRYAMBAKAM';
    
    const titleBrand2 = document.createElement('span');
    titleBrand2.className = 'intro__title-brand';
    titleBrand2.textContent = 'OASIS';
    
    title.appendChild(titleMain);
    title.appendChild(titleBrand1);
    title.appendChild(titleBrand2);
    content.appendChild(title);

    // Tagline
    const tagline = document.createElement('p');
    tagline.className = 'intro__tagline';
    tagline.textContent = 'Self-Generating Code Well';
    content.appendChild(tagline);

    // Description
    const description = document.createElement('p');
    description.className = 'intro__description';
    description.textContent = 'Train your inner code through recursive symbolic insight';
    content.appendChild(description);

    // CTA Button
    const cta = document.createElement('button');
    cta.className = 'intro__cta';
    cta.textContent = 'BEGIN JOURNEY';
    cta.addEventListener('click', () => {
      // Smooth scroll to first content section
      const firstSection = document.querySelector('.content-wrap');
      if (firstSection) {
        firstSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
    content.appendChild(cta);

    this.element.appendChild(content);

    // Info indicator (down arrow)
    const info = document.createElement('span');
    info.className = 'intro__info';
    info.textContent = '↓';
    this.element.appendChild(info);
  }

  protected onInit(): void {
    // Wait for next frame to ensure canvas is in DOM
    requestAnimationFrame(() => {
      setTimeout(() => {
        this.initShader();
      }, 100);
    });
  }

  private async initShader(): Promise<void> {
    // Try to find canvas in DOM
    const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement;
    if (!canvas) {
      console.error('Canvas not found in DOM');
      return;
    }

    console.log('Initializing shader on canvas:', canvas);
    
    try {
      const { initShader } = await import('@/utils/shader');
      initShader();
      console.log('Shader initialized successfully');
    } catch (error) {
      console.error('Failed to initialize shader:', error);
    }
  }

  protected setupAnimations(): void {
    // Hero animations are handled by CSS and GSAP in archive
    // No additional animations needed here
  }
}
