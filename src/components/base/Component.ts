// Tryambakam OASIS - Base Component Class
import { ComponentConfig, ComponentLifecycle } from '@/types';

export abstract class Component implements ComponentLifecycle {
  protected element: HTMLElement;
  protected config: ComponentConfig;
  protected children: Component[] = [];
  protected isInitialized = false;

  constructor(config: ComponentConfig) {
    this.config = config;
    this.element = this.createElement();
    this.setupElement();
  }

  protected abstract createElement(): HTMLElement;
  protected abstract renderContent(): void;

  protected setupElement(): void {
    if (this.config.id) {
      this.element.id = this.config.id;
    }

    if (this.config.className) {
      this.element.className = this.config.className;
    }

    if (this.config.data) {
      Object.entries(this.config.data).forEach(([key, value]) => {
        this.element.dataset[key] = String(value);
      });
    }
  }

  init(): void {
    if (this.isInitialized) return;

    this.renderContent();
    this.bindEvents();
    this.setupAnimations();

    this.children.forEach(child => child.init());

    this.isInitialized = true;
    this.onInit();
  }

  protected onInit(): void {
    // Override in subclasses
  }

  render(): void {
    this.renderContent();
    this.children.forEach(child => child.render());
  }

  destroy(): void {
    this.children.forEach(child => child.destroy());
    this.unbindEvents();
    this.element.remove();
    this.onDestroy();
  }

  protected onDestroy(): void {
    // Override in subclasses
  }

  protected bindEvents(): void {
    // Override in subclasses
  }

  protected unbindEvents(): void {
    // Override in subclasses
  }

  protected setupAnimations(): void {
    // Override in subclasses
  }

  update(data: any): void {
    this.config.data = { ...this.config.data, ...data };
    this.render();
    this.onUpdate(data);
  }

  protected onUpdate(data: any): void {
    // Override in subclasses
  }

  addChild(child: Component): void {
    this.children.push(child);
    this.element.appendChild(child.element);
  }

  removeChild(child: Component): void {
    const index = this.children.indexOf(child);
    if (index > -1) {
      this.children.splice(index, 1);
      child.destroy();
    }
  }

  getElement(): HTMLElement {
    return this.element;
  }

  getConfig(): ComponentConfig {
    return this.config;
  }
}
