// Tryambakam OASIS - Unified Animation System
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimationConfig, ScrollTriggerConfig } from '@/types';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

export class AnimationManager {
  private static instance: AnimationManager;
  private timelines: Map<string, gsap.core.Timeline> = new Map();
  private scrollTriggers: ScrollTrigger[] = [];

  static getInstance(): AnimationManager {
    if (!AnimationManager.instance) {
      AnimationManager.instance = new AnimationManager();
    }
    return AnimationManager.instance;
  }

  createTimeline(id: string, config?: { paused?: boolean }): gsap.core.Timeline {
    const timeline = gsap.timeline({ paused: config?.paused });
    this.timelines.set(id, timeline);
    return timeline;
  }

  getTimeline(id: string): gsap.core.Timeline | undefined {
    return this.timelines.get(id);
  }

  createScrollTrigger(config: ScrollTriggerConfig): ScrollTrigger {
    const trigger = ScrollTrigger.create(config);
    this.scrollTriggers.push(trigger);
    return trigger;
  }

  killTimeline(id: string): void {
    const timeline = this.timelines.get(id);
    if (timeline) {
      timeline.kill();
      this.timelines.delete(id);
    }
  }

  killAllScrollTriggers(): void {
    this.scrollTriggers.forEach(trigger => trigger.kill());
    this.scrollTriggers = [];
  }

  destroy(): void {
    this.timelines.forEach(timeline => timeline.kill());
    this.killAllScrollTriggers();
    this.timelines.clear();
  }
}

export const animate = {
  fadeIn: (element: Element | string, config: AnimationConfig = {}) => {
    return gsap.fromTo(
      element,
      { opacity: 0, y: 30 },
      {
        opacity: 1,
        y: 0,
        duration: config.duration || 0.8,
        delay: config.delay || 0,
        ease: config.ease || 'power2.out'
      }
    );
  },

  slideIn: (element: Element | string, direction: 'left' | 'right' | 'up' | 'down' = 'up', config: AnimationConfig = {}) => {
    const fromProps = {
      left: { x: -50, opacity: 0 },
      right: { x: 50, opacity: 0 },
      up: { y: 50, opacity: 0 },
      down: { y: -50, opacity: 0 }
    };

    return gsap.fromTo(
      element,
      fromProps[direction],
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: config.duration || 0.8,
        delay: config.delay || 0,
        ease: config.ease || 'power2.out'
      }
    );
  },

  textReveal: (element: Element | string, config: AnimationConfig = {}) => {
    const textElement = typeof element === 'string' ? document.querySelector(element) : element;
    if (!textElement) return;

    const text = textElement.textContent || '';
    const words = text.split(' ');

    textElement.innerHTML = words
      .map(word => `<span class="word">${word}</span>`)
      .join(' ');

    const wordElements = textElement.querySelectorAll('.word');

    return gsap.fromTo(
      wordElements,
      { opacity: 0, y: 20 },
      {
        opacity: 1,
        y: 0,
        duration: config.duration || 0.6,
        stagger: 0.1,
        delay: config.delay || 0,
        ease: config.ease || 'power2.out'
      }
    );
  },

  parallax: (element: Element | string, config: ScrollTriggerConfig = {}) => {
    return gsap.fromTo(
      element,
      { y: 0 },
      {
        y: -100,
        ease: 'none',
        scrollTrigger: {
          trigger: config.trigger || element,
          start: config.start || 'top bottom',
          end: config.end || 'bottom top',
          scrub: config.scrub || true
        }
      }
    );
  }
};

export { gsap, ScrollTrigger };
