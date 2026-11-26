export type RamOption =
  | '2GB RAM'
  | '3GB RAM'
  | '4GB RAM'
  | '6GB RAM'
  | '8GB RAM'
  | '12GB RAM'
  | '16GB RAM';

export type FingerOption = '2 Finger' | '3 Finger';

export interface SensitivityValues {
  general: number;
  redDot: number;
  scope2x: number;
  scope4x: number;
  sniperScope: number;
  freeLook: number;
  aimSensitivity: number;
  dpi: number;
}

export interface SensitivityProfile {
  id: string;
  mobileName: string;
  ram: RamOption;
  finger: FingerOption;
  values: SensitivityValues;
  recommendedValues: SensitivityValues;
  dpiRangeLabel: string;
  tuningSummary: string;
  updatedAt: string;
}

export interface HudZone {
  id: string;
  label: string;
  fingerRole: 'Left Thumb' | 'Right Thumb' | 'Left Index';
  x: number; // percentage 0-100
  y: number; // percentage 0-100
  size: number; // relative px diameter
  accent: 'cyan' | 'purple' | 'emerald' | 'rose' | 'blue';
}

export interface HudRecommendation {
  title: string;
  subtitle: string;
  summary: string;
  fireButtonSize: string;
  fireButtonPosition: string;
  ergonomicTips: string[];
  zones: HudZone[];
}
