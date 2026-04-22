// Tryambakam OASIS - Content Section Component
import { Section } from '../base/Section';
import { SectionData } from '@/types';

export class ContentSection extends Section {
  constructor(data: SectionData) {
    super(data);
  }

  protected createElement(): HTMLElement {
    const section = document.createElement('div');
    section.className = 'content-wrap';
    return section;
  }

  protected renderContent(): void {
    // Title section
    const contentTitle = document.createElement('div');
    contentTitle.className = 'content';
    
    const titleWrap = document.createElement('div');
    titleWrap.className = 'title-wrap';
    
    const titleUp = document.createElement('span');
    titleUp.className = 'title title--up';
    titleUp.textContent = this.data.titleUp;
    
    const titleDown = document.createElement('span');
    titleDown.className = 'title title--down';
    titleDown.textContent = this.data.titleDown;
    
    titleWrap.appendChild(titleUp);
    titleWrap.appendChild(titleDown);
    contentTitle.appendChild(titleWrap);
    this.element.appendChild(contentTitle);

    // Content with image and text
    const contentLayout = document.createElement('div');
    contentLayout.className = `content content--layout content--layout-${this.data.layout}`;
    
    if (this.data.svgData) {
      const svg = this.createSVG();
      contentLayout.appendChild(svg);
    }
    
    const text = document.createElement('p');
    text.className = 'content__text';
    text.textContent = this.data.content;
    contentLayout.appendChild(text);
    
    this.element.appendChild(contentLayout);
  }

  private createSVG(): SVGSVGElement {
    const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('class', `content__img content__img--${this.data.layout}`);
    svg.setAttribute('width', String(this.data.svgData!.width));
    svg.setAttribute('height', String(this.data.svgData!.height));
    svg.setAttribute('version', '1.1');
    svg.setAttribute('viewBox', this.data.svgData!.viewBox);
    
    // Create defs
    const defs = document.createElementNS('http://www.w3.org/2000/svg', 'defs');
    defs.innerHTML = this.data.svgData!.filterDef + this.data.svgData!.maskDef;
    svg.appendChild(defs);
    
    // Create image
    const image = document.createElementNS('http://www.w3.org/2000/svg', 'image');
    image.setAttributeNS('http://www.w3.org/1999/xlink', 'href', this.data.svgData!.imageHref);
    image.setAttribute('width', String(this.data.svgData!.width));
    image.setAttribute('height', String(this.data.svgData!.height));
    image.setAttribute('mask', `url(#${this.data.svgData!.maskId})`);
    svg.appendChild(image);
    
    return svg;
  }

  protected setupAnimations(): void {
    // Animate mask reveal on scroll
    if (typeof window !== 'undefined' && this.data.svgData) {
      import('@/utils/animation').then(({ ScrollTrigger }) => {
        import('gsap').then(({ gsap }) => {
          const mask = this.element.querySelector('.mask');
          if (!mask) return;

          // Get final values from data attributes
          const finalValue = mask.getAttribute('data-value-final');
          const finalValueY = mask.getAttribute('data-value-final-y');
          
          // Determine which property to animate based on element type
          const tagName = mask.tagName.toLowerCase();
          
          if (tagName === 'circle') {
            // Animate circle radius
            ScrollTrigger.create({
              trigger: this.element,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              onUpdate: (self) => {
                const progress = self.progress;
                const r = parseFloat(finalValue!) * progress;
                mask.setAttribute('r', String(r));
              }
            });
          } else if (tagName === 'path') {
            // Animate path d attribute
            const initialD = mask.getAttribute('d');
            ScrollTrigger.create({
              trigger: this.element,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              onUpdate: (self) => {
                if (self.progress > 0.5) {
                  mask.setAttribute('d', finalValue!);
                } else {
                  mask.setAttribute('d', initialD!);
                }
              }
            });
          } else if (tagName === 'rect') {
            // Animate rect height
            ScrollTrigger.create({
              trigger: this.element,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              onUpdate: (self) => {
                const progress = self.progress;
                const height = parseFloat(finalValue!) * progress;
                mask.setAttribute('height', String(height));
              }
            });
          } else if (tagName === 'polygon') {
            // Animate polygon points
            const initialPoints = mask.getAttribute('points');
            ScrollTrigger.create({
              trigger: this.element,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              onUpdate: (self) => {
                if (self.progress > 0.5) {
                  mask.setAttribute('points', finalValue!);
                } else {
                  mask.setAttribute('points', initialPoints!);
                }
              }
            });
          } else if (tagName === 'ellipse') {
            // Animate ellipse rx and ry
            ScrollTrigger.create({
              trigger: this.element,
              start: 'top center',
              end: 'bottom center',
              scrub: true,
              onUpdate: (self) => {
                const progress = self.progress;
                const rx = parseFloat(finalValue!) * progress;
                const ry = finalValueY ? parseFloat(finalValueY) * progress : rx;
                mask.setAttribute('rx', String(rx));
                mask.setAttribute('ry', String(ry));
              }
            });
          }
        });
      });
    }
  }
}
