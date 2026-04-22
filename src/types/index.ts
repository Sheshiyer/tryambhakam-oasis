// Tryambakam OASIS - TypeScript Type Definitions

export interface ComponentConfig {
  id: string;
  className?: string;
  data?: Record<string, any>;
}

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  ease?: string;
  scrub?: boolean | number;
}

export interface ScrollTriggerConfig {
  trigger?: string | Element;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  pin?: boolean;
  markers?: boolean;
}

export interface ShaderConfig {
  vertexShader: string;
  fragmentShader: string;
  uniforms?: Record<string, any>;
}

export interface SVGMaskData {
  width: number;
  height: number;
  viewBox: string;
  filterId: string;
  filterDef: string;
  maskId: string;
  maskDef: string;
  imageHref: string;
}

export interface SectionData {
  id: string;
  title: string;
  titleUp: string;
  titleDown: string;
  subtitle?: string;
  content: string;
  position?: 'center' | 'left' | 'right' | 'top' | 'bottom';
  animation?: AnimationConfig;
  layout?: number;
  svgData?: SVGMaskData;
}

export interface AppConfig {
  title: string;
  description: string;
  theme: 'dark' | 'light';
  animations: {
    enabled: boolean;
    reducedMotion: boolean;
  };
}

export interface ComponentLifecycle {
  init(): void;
  render(): void;
  destroy(): void;
  update?(data: any): void;
}
