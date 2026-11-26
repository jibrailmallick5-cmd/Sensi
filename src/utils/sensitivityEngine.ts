import {
  FingerOption,
  HudRecommendation,
  RamOption,
  SensitivityProfile,
  SensitivityValues,
} from '../types/sensitivity';

export const RAM_OPTIONS: RamOption[] = [
  '2GB RAM',
  '3GB RAM',
  '4GB RAM',
  '6GB RAM',
  '8GB RAM',
  '12GB RAM',
  '16GB RAM',
];

export const EXAMPLE_PHONES: string[] = [
  'Samsung M14',
  'Redmi Note 12',
  'Realme C55',
  'Vivo Y21',
];

export const DEFAULT_SENSITIVITY: SensitivityValues = {
  general: 145,
  redDot: 132,
  scope2x: 112,
  scope4x: 88,
  sniperScope: 58,
  freeLook: 120,
  aimSensitivity: 128,
  dpi: 440,
};

interface RamTuningTier {
  generalOffset: number;
  scopeOffset: number;
  aimOffset: number;
  dpiBase: number;
  dpiRange: string;
  note: string;
}

const RAM_TIERS: Record<RamOption, RamTuningTier> = {
  '2GB RAM': {
    generalOffset: 24,
    scopeOffset: 16,
    aimOffset: 18,
    dpiBase: 390,
    dpiRange: '380 – 420 DPI',
    note: 'Higher base swipe speed helps compensate for tighter frame pacing and smaller swipe travel.',
  },
  '3GB RAM': {
    generalOffset: 20,
    scopeOffset: 14,
    aimOffset: 15,
    dpiBase: 410,
    dpiRange: '390 – 440 DPI',
    note: 'Responsive camera sweep balanced with controlled mid-range scope tracking.',
  },
  '4GB RAM': {
    generalOffset: 14,
    scopeOffset: 10,
    aimOffset: 11,
    dpiBase: 440,
    dpiRange: '411 – 460 DPI',
    note: 'Balanced close-range tracking and steady Red Dot recoil control for everyday play.',
  },
  '6GB RAM': {
    generalOffset: 8,
    scopeOffset: 6,
    aimOffset: 7,
    dpiBase: 460,
    dpiRange: '440 – 480 DPI',
    note: 'Crisp micro-adjustments with smooth 2X and 4X spray stability.',
  },
  '8GB RAM': {
    generalOffset: 2,
    scopeOffset: 2,
    aimOffset: 3,
    dpiBase: 480,
    dpiRange: '460 – 510 DPI',
    note: 'Precision-focused sensitivity curve designed for consistent drag-aiming and low overshoot.',
  },
  '12GB RAM': {
    generalOffset: -4,
    scopeOffset: -2,
    aimOffset: -2,
    dpiBase: 510,
    dpiRange: '480 – 540 DPI',
    note: 'Fine-grained reticle control tuned for steady long-range tracking and rapid target switching.',
  },
  '16GB RAM': {
    generalOffset: -8,
    scopeOffset: -4,
    aimOffset: -4,
    dpiBase: 540,
    dpiRange: '500 – 580 DPI',
    note: 'Competitive low-overshoot profile prioritizing pinpoint headshot alignment across all scopes.',
  },
};

function clampSensi(value: number, min = 20, max = 200): number {
  return Math.max(min, Math.min(max, Math.round(value)));
}

export function generateRecommendedSensitivity(
  ram: RamOption,
  finger: FingerOption
): {
  values: SensitivityValues;
  dpiRangeLabel: string;
  tuningSummary: string;
} {
  const tier = RAM_TIERS[ram];
  const isThreeFinger = finger === '3 Finger';

  // 2-Finger thumb players benefit from slightly quicker General/Red Dot flicks;
  // 3-Finger claw players gain independent index-finger firing, enabling steadier Aim/Scope tracking.
  const fingerGeneralMod = isThreeFinger ? -6 : 6;
  const fingerScopeMod = isThreeFinger ? -4 : 4;
  const fingerFreeLookMod = isThreeFinger ? 12 : -4;
  const fingerAimMod = isThreeFinger ? -5 : 5;
  const dpiMod = isThreeFinger ? 15 : 0;

  const values: SensitivityValues = {
    general: clampSensi(154 + tier.generalOffset + fingerGeneralMod),
    redDot: clampSensi(138 + tier.generalOffset * 0.8 + fingerGeneralMod),
    scope2x: clampSensi(116 + tier.scopeOffset + fingerScopeMod),
    scope4x: clampSensi(92 + tier.scopeOffset * 0.8 + fingerScopeMod),
    sniperScope: clampSensi(60 + tier.scopeOffset * 0.5 + (isThreeFinger ? -2 : 3)),
    freeLook: clampSensi(126 + tier.generalOffset * 0.4 + fingerFreeLookMod),
    aimSensitivity: clampSensi(134 + tier.aimOffset + fingerAimMod),
    dpi: Math.round(tier.dpiBase + dpiMod),
  };

  const fingerSummary = isThreeFinger
    ? '3-Finger Claw profile balances independent left-index fire control with tighter scope precision.'
    : '2-Finger Thumb profile boosts horizontal swipe responsiveness for quick camera turns with one thumb.';

  return {
    values,
    dpiRangeLabel: tier.dpiRange,
    tuningSummary: `${tier.note} ${fingerSummary}`,
  };
}

export function getHudRecommendation(finger: FingerOption): HudRecommendation {
  if (finger === '3 Finger') {
    return {
      title: '3-Finger Claw Hybrid HUD',
      subtitle: 'Left Index Trigger · Dual Thumb Movement & Aim',
      summary:
        'Move your primary Fire button to the top-left corner for your left index finger so your right thumb stays 100% dedicated to aiming, tracking, and crouching.',
      fireButtonSize: '58% – 66%',
      fireButtonPosition: 'Top-Left Claw Zone (18% from left, 22% from top)',
      ergonomicTips: [
        'Keep the Left Fire button enlarged in the upper-left corner so your index finger taps cleanly without blocking enemy visibility.',
        'Place Crouch and Jump within easy reach of your right thumb arc for instant jump-shots while maintaining continuous crosshair drag.',
        'Position Scope / ADS slightly above your right thumb resting point to trigger quick-scopes without losing aim momentum.',
        'Reduce button opacity to 45%–60% on secondary icons to keep screen clutter low during close-range duels.',
      ],
      zones: [
        {
          id: 'fire-claw',
          label: 'Fire (Claw)',
          fingerRole: 'Left Index',
          x: 16,
          y: 22,
          size: 46,
          accent: 'rose',
        },
        {
          id: 'joystick',
          label: 'Move Stick',
          fingerRole: 'Left Thumb',
          x: 17,
          y: 72,
          size: 52,
          accent: 'cyan',
        },
        {
          id: 'backpack',
          label: 'Bag / Heal',
          fingerRole: 'Left Thumb',
          x: 34,
          y: 80,
          size: 32,
          accent: 'blue',
        },
        {
          id: 'scope',
          label: 'Scope ADS',
          fingerRole: 'Right Thumb',
          x: 84,
          y: 34,
          size: 40,
          accent: 'purple',
        },
        {
          id: 'jump',
          label: 'Jump',
          fingerRole: 'Right Thumb',
          x: 88,
          y: 58,
          size: 36,
          accent: 'emerald',
        },
        {
          id: 'crouch',
          label: 'Crouch',
          fingerRole: 'Right Thumb',
          x: 75,
          y: 78,
          size: 36,
          accent: 'cyan',
        },
        {
          id: 'reload',
          label: 'Reload',
          fingerRole: 'Right Thumb',
          x: 64,
          y: 82,
          size: 32,
          accent: 'blue',
        },
      ],
    };
  }

  return {
    title: '2-Finger Classic Thumb HUD',
    subtitle: 'Ergonomic Dual-Thumb · High Aim Drag Clearance',
    summary:
      'Keep your primary Fire button in the lower-right comfort zone with generous empty screen space above it so your right thumb can drag upward cleanly for headshots.',
    fireButtonSize: '48% – 55%',
    fireButtonPosition: 'Lower-Right Thumb Zone (82% from left, 72% from top)',
    ergonomicTips: [
      'Leave clear vertical space directly above the right Fire button so upward drag-aiming never collides with Scope or Jump icons.',
      'Enable Quick Weapon Switch near your left thumb edge to swap weapons fast without interrupting right-thumb camera control.',
      'Place Crouch and Gloo/Cover controls in a compact diagonal arc around your right thumb for natural one-swipe defensive drops.',
      'Keep Joystick scale medium (85%–100%) on the lower-left to prevent accidental over-straying during tight strafes.',
    ],
    zones: [
      {
        id: 'joystick',
        label: 'Move Stick',
        fingerRole: 'Left Thumb',
        x: 18,
        y: 72,
        size: 52,
        accent: 'cyan',
      },
      {
        id: 'quick-fire-left',
        label: 'Sprint / Bag',
        fingerRole: 'Left Thumb',
        x: 32,
        y: 82,
        size: 32,
        accent: 'blue',
      },
      {
        id: 'scope',
        label: 'Scope ADS',
        fingerRole: 'Right Thumb',
        x: 87,
        y: 44,
        size: 38,
        accent: 'purple',
      },
      {
        id: 'fire-right',
        label: 'Fire',
        fingerRole: 'Right Thumb',
        x: 80,
        y: 71,
        size: 46,
        accent: 'rose',
      },
      {
        id: 'jump',
        label: 'Jump',
        fingerRole: 'Right Thumb',
        x: 90,
        y: 62,
        size: 34,
        accent: 'emerald',
      },
      {
        id: 'crouch',
        label: 'Crouch',
        fingerRole: 'Right Thumb',
        x: 68,
        y: 80,
        size: 34,
        accent: 'cyan',
      },
    ],
  };
}

export function formatProfileForClipboard(profile: {
  mobileName: string;
  ram: RamOption;
  finger: FingerOption;
  values: SensitivityValues;
}): string {
  const deviceTitle = profile.mobileName.trim() || 'Custom Mobile Device';
  const hud = getHudRecommendation(profile.finger);

  return [
    `SENSI PRO — Sensitivity Profile`,
    `================================`,
    `Mobile Name: ${deviceTitle}`,
    `RAM Tier: ${profile.ram}`,
    `Finger Layout: ${profile.finger} (${hud.title})`,
    ``,
    `Sensitivity Settings:`,
    `- General Sensitivity: ${profile.values.general}`,
    `- Red Dot Sensitivity: ${profile.values.redDot}`,
    `- 2X Scope Sensitivity: ${profile.values.scope2x}`,
    `- 4X Scope Sensitivity: ${profile.values.scope4x}`,
    `- Sniper Scope Sensitivity: ${profile.values.sniperScope}`,
    `- Free Look Sensitivity: ${profile.values.freeLook}`,
    `- Aim Sensitivity: ${profile.values.aimSensitivity}`,
    `- Recommended / Custom DPI: ${profile.values.dpi} DPI`,
    ``,
    `HUD Guidance:`,
    `- Fire Button Size: ${hud.fireButtonSize}`,
    `- Fire Button Zone: ${hud.fireButtonPosition}`,
    ``,
    `Note: Apply these values manually inside your game & device settings.`,
  ].join('\n');
}

export function createSavedProfile(
  mobileName: string,
  ram: RamOption,
  finger: FingerOption,
  values: SensitivityValues,
  recommendedValues: SensitivityValues,
  dpiRangeLabel: string,
  tuningSummary: string
): SensitivityProfile {
  return {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    mobileName: mobileName.trim(),
    ram,
    finger,
    values: { ...values },
    recommendedValues: { ...recommendedValues },
    dpiRangeLabel,
    tuningSummary,
    updatedAt: new Date().toISOString(),
  };
}
