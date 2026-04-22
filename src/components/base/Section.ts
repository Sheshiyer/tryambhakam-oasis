// Tryambakam OASIS - Base Section Component
import { Component } from './Component';
import { SectionData } from '@/types';

export abstract class Section extends Component {
  protected data: SectionData;

  constructor(data: SectionData, config: any = {}) {
    super({
      id: data.id,
      className: `section section--${data.id}`,
      data: { ...config, ...data }
    });
    this.data = data;
  }

  protected createElement(): HTMLElement {
    const section = document.createElement('section');
    section.className = 'content-section';
    return section;
  }

  protected renderContent(): void {
    const wrapper = document.createElement('div');
    wrapper.className = 'content-section__wrapper';

    if (this.data.title) {
      const title = document.createElement('h2');
      title.className = 'content-section__title';
      title.innerHTML = this.data.title.split(' ').map(word =>
        `<span class="content-section__title--split">${word}</span>`
      ).join(' ');
      wrapper.appendChild(title);
    }

    if (this.data.content) {
      const content = document.createElement('p');
      content.className = 'content-section__copy';
      content.textContent = this.data.content;
      wrapper.appendChild(content);
    }

    // Clear and append
    this.element.innerHTML = '';
    this.element.appendChild(wrapper);
  }

  protected setupAnimations(): void {
    // Default fade-in animation
    if (typeof window !== 'undefined') {
      import('@/utils/animation').then(({ animate }) => {
        animate.fadeIn(this.element, { delay: 0.2 });
      });
    }
  }
}
