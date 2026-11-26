import React from 'react';
import {
  Sliders,
  Sparkles,
  RotateCcw,
  Save,
  Copy,
  Check,
  MonitorSmartphone,
  Lock,
} from 'lucide-react';
import {
  FingerOption,
  RamOption,
  SensitivityValues,
} from '../types/sensitivity';

interface SensitivityEditorProps {
  mobileName: string;
  ram: RamOption;
  finger: FingerOption;
  values: SensitivityValues;
  dpiRangeLabel: string;
  tuningSummary: string;
  hasGenerated: boolean;
  copied: boolean;
  savedJustNow: boolean;
  onGenerate: () => void;
  onReset: () => void;
  onSave: () => void;
  onCopy: () => void;
}

interface SensitivityFieldMeta {
  key: Exclude<keyof SensitivityValues, 'dpi'>;
  label: string;
  description: string;
  accentColor: string;
}

const SENSITIVITY_FIELDS: SensitivityFieldMeta[] = [
  {
    key: 'general',
    label: 'General Sensitivity',
    description: 'Overall camera turn speed and hip-fire drag responsiveness.',
    accentColor: '#ff3b6b',
  },
  {
    key: 'redDot',
    label: 'Red Dot Sensitivity',
    description: 'Close-to-mid range holographic and red-dot sight tracking.',
    accentColor: '#a855f7',
  },
  {
    key: 'scope2x',
    label: '2X Scope Sensitivity',
    description: 'Medium-range burst control and lateral target tracking.',
    accentColor: '#3b82f6',
  },
  {
    key: 'scope4x',
    label: '4X Scope Sensitivity',
    description: 'Longer-range rifle spray stability and micro-recoil control.',
    accentColor: '#06b6d4',
  },
  {
    key: 'sniperScope',
    label: 'Sniper Scope Sensitivity',
    description: 'Precision bolt-action flick control and steady crosshairs.',
    accentColor: '#10b981',
  },
  {
    key: 'freeLook',
    label: 'Free Look Sensitivity',
    description: 'Eye-icon camera swivel speed while sprinting or parachuting.',
    accentColor: '#00e5ff',
  },
  {
    key: 'aimSensitivity',
    label: 'Aim Sensitivity',
    description: 'ADS lock-on smoothness and fine vertical headshot drag.',
    accentColor: '#f43f5e',
  },
];

export const SensitivityEditor: React.FC<SensitivityEditorProps> = ({
  mobileName,
  ram,
  finger,
  values,
  dpiRangeLabel,
  tuningSummary,
  hasGenerated,
  copied,
  savedJustNow,
  onGenerate,
  onReset,
  onSave,
  onCopy,
}) => {
  const displayDevice = mobileName.trim() || 'Custom Mobile Device';
  const dpiPct = Math.max(0, Math.min(100, ((values.dpi - 300) / 500) * 100));

  return (
    <section
      id="sensitivity-settings"
      aria-labelledby="sensitivity-heading"
      className="glass-panel rgb-border-glow rounded-2xl p-5 sm:p-7"
    >
      {/* Header & Active Profile Summary */}
      <div className="flex flex-col gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-purple-400">
            Step 02 · Generated Calibration
          </p>
          <h2
            id="sensitivity-heading"
            className="font-display mt-1 text-2xl font-bold tracking-wide text-white"
          >
            Sensitivity Settings
          </h2>
          <div className="mt-2 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm text-zinc-300">
            <span className="font-semibold text-white">{displayDevice}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span>{ram}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span>{finger}</span>
            <span className="text-zinc-600" aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <Lock className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{hasGenerated ? 'Locked Generated Profile' : 'Ready'}</span>
            </span>
          </div>
        </div>

        {/* Action Toolbar */}
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onGenerate}
            className="rgb-button-glow min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Generate Settings</span>
          </button>

          <button
            type="button"
            onClick={onSave}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 px-4 py-2.5 text-sm font-semibold text-emerald-200 transition-all hover:border-emerald-400/80 hover:bg-emerald-500/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
          >
            {savedJustNow ? (
              <Check className="h-4 w-4 text-emerald-300" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{savedJustNow ? 'Saved!' : 'Save Settings'}</span>
          </button>

          <button
            type="button"
            onClick={onCopy}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/40 bg-cyan-500/15 px-4 py-2.5 text-sm font-semibold text-cyan-200 transition-all hover:border-cyan-400/80 hover:bg-cyan-500/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
          >
            {copied ? (
              <Check className="h-4 w-4 text-cyan-300" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{copied ? 'Copied!' : 'Copy Settings'}</span>
          </button>

          <button
            type="button"
            onClick={onReset}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-all hover:border-rose-400/60 hover:bg-rose-500/15 hover:text-rose-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Settings</span>
          </button>
        </div>
      </div>

      {/* Recommendation Note */}
      <div className="mt-5 rounded-xl border border-white/10 bg-black/50 px-4 py-3 text-xs sm:text-sm text-zinc-300 leading-relaxed">
        <span className="font-semibold text-cyan-300">Profile Guidance: </span>
        {tuningSummary}
      </div>

      {/* Read-Only Sensitivity Cards Grid */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        {SENSITIVITY_FIELDS.map((field) => {
          const val = values[field.key];
          const pct = Math.max(0, Math.min(100, (val / 200) * 100));

          return (
            <div
              key={field.key}
              className="rounded-xl border border-white/10 bg-black/55 p-4 transition-colors hover:border-white/20"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Sliders
                      className="h-3.5 w-3.5 shrink-0"
                      style={{ color: field.accentColor }}
                      aria-hidden="true"
                    />
                    <span>{field.label}</span>
                  </div>
                  <p className="mt-1 text-xs text-zinc-400">{field.description}</p>
                </div>

                <div className="shrink-0 rounded-lg border border-white/15 bg-black/80 px-3 py-1.5 text-center">
                  <span
                    className="font-mono tabular-nums text-base font-bold text-white"
                    aria-label={`${field.label}: ${val}`}
                  >
                    {val}
                  </span>
                </div>
              </div>

              {/* Static Visual Meter (Locked) */}
              <div className="mt-4">
                <div
                  role="progressbar"
                  aria-label={field.label}
                  aria-valuenow={val}
                  aria-valuemin={0}
                  aria-valuemax={200}
                  className="h-2 w-full overflow-hidden rounded-full bg-white/10"
                >
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${pct}%`,
                      backgroundColor: field.accentColor,
                      boxShadow: `0 0 12px ${field.accentColor}`,
                    }}
                  />
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400 font-mono tabular-nums">
                  <span>0</span>
                  <span className="text-zinc-300">
                    Generated Value: <strong className="text-cyan-300">{val}</strong> / 200
                  </span>
                  <span>200</span>
                </div>
              </div>
            </div>
          );
        })}

        {/* DPI Information Card (Read-Only) */}
        <div className="rounded-xl border border-cyan-400/25 bg-black/60 p-4 transition-colors hover:border-cyan-400/45">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-white">
                <MonitorSmartphone
                  className="h-4 w-4 shrink-0 text-cyan-400"
                  aria-hidden="true"
                />
                <span>DPI Information</span>
              </div>
              <p className="mt-1 text-xs text-zinc-400">
                Recommended target range: <span className="font-mono text-cyan-300">{dpiRangeLabel}</span>
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0 rounded-lg border border-cyan-400/35 bg-black/80 px-3 py-1.5">
              <span
                className="font-mono tabular-nums text-base font-bold text-cyan-200"
                aria-label={`Recommended DPI: ${values.dpi}`}
              >
                {values.dpi}
              </span>
              <span className="font-mono text-xs text-zinc-400">DPI</span>
            </div>
          </div>

          <div className="mt-4">
            <div
              role="progressbar"
              aria-label="Recommended DPI"
              aria-valuenow={values.dpi}
              aria-valuemin={300}
              aria-valuemax={800}
              className="h-2 w-full overflow-hidden rounded-full bg-white/10"
            >
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${dpiPct}%`,
                  background: 'linear-gradient(90deg, #00e5ff, #a855f7)',
                  boxShadow: '0 0 12px rgba(0, 229, 255, 0.7)',
                }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-zinc-400 font-mono tabular-nums">
              <span>300 DPI</span>
              <span className="text-zinc-300">
                Generated DPI: <strong className="text-cyan-300">{values.dpi} DPI</strong>
              </span>
              <span>800 DPI</span>
            </div>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-zinc-400">
            DPI (Smallest Width) is adjusted manually in Android Developer Options or display settings. This site only provides guidance and does not alter system or game files.
          </p>
        </div>
      </div>
    </section>
  );
};
