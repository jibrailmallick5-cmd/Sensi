import React from 'react';
import { Layers, CheckCircle2, Crosshair } from 'lucide-react';
import { FingerOption, HudZone } from '../types/sensitivity';
import { getHudRecommendation } from '../utils/sensitivityEngine';

interface HudRecommendationPanelProps {
  finger: FingerOption;
  onFingerChange: (finger: FingerOption) => void;
}

const ACCENT_STYLES: Record<HudZone['accent'], string> = {
  rose: 'border-rose-400/80 bg-rose-500/25 text-rose-100 shadow-[0_0_16px_rgba(244,63,94,0.45)]',
  cyan: 'border-cyan-400/80 bg-cyan-500/20 text-cyan-100 shadow-[0_0_16px_rgba(6,182,212,0.4)]',
  purple: 'border-purple-400/80 bg-purple-500/25 text-purple-100 shadow-[0_0_16px_rgba(168,85,247,0.45)]',
  emerald: 'border-emerald-400/80 bg-emerald-500/20 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.4)]',
  blue: 'border-blue-400/80 bg-blue-500/20 text-blue-100 shadow-[0_0_16px_rgba(59,130,246,0.4)]',
};

export const HudRecommendationPanel: React.FC<HudRecommendationPanelProps> = ({
  finger,
  onFingerChange,
}) => {
  const hud = getHudRecommendation(finger);

  return (
    <section
      id="hud-layout"
      aria-labelledby="hud-layout-heading"
      className="glass-panel rgb-border-glow rounded-2xl p-5 sm:p-7"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-emerald-400">
            HUD Layout Advisor · {finger}
          </p>
          <h2
            id="hud-layout-heading"
            className="font-display mt-1 text-2xl font-bold tracking-wide text-white"
          >
            {hud.title}
          </h2>
          <p className="mt-1 text-sm text-zinc-400">{hud.subtitle}</p>
        </div>

        {/* Segmented Finger Switcher */}
        <div className="inline-flex self-start rounded-xl border border-white/15 bg-black/70 p-1">
          {(['2 Finger', '3 Finger'] as FingerOption[]).map((option) => {
            const active = finger === option;
            return (
              <button
                key={option}
                type="button"
                onClick={() => onFingerChange(option)}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-gradient-to-r from-cyan-500/30 to-purple-500/30 text-white border border-cyan-400/50'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {option}
              </button>
            );
          })}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Visual Phone HUD Blueprint */}
        <div className="lg:col-span-7 flex flex-col">
          <div className="relative flex-1 min-h-[260px] sm:min-h-[310px] w-full overflow-hidden rounded-2xl border border-white/15 bg-gradient-to-br from-zinc-950 via-black to-zinc-900 p-4">
            {/* Subtle Tactical Grid Overlay */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-20"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)',
                backgroundSize: '32px 32px',
              }}
            />

            {/* Center Crosshair Reference */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1 opacity-45"
            >
              <Crosshair className="h-7 w-7 text-cyan-300" />
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                Aim Zone
              </span>
            </div>

            {/* Minimap placeholder outline (top-left/right neutral screen marker) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-4 top-4 h-12 w-12 rounded-lg border border-dashed border-white/15 bg-white/[0.02] flex items-center justify-center"
            >
              <span className="font-mono text-[9px] text-zinc-500">MAP</span>
            </div>

            {/* HUD Control Zones */}
            {hud.zones.map((zone) => (
              <div
                key={zone.id}
                style={{
                  left: `${zone.x}%`,
                  top: `${zone.y}%`,
                }}
                className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-1"
              >
                <div
                  style={{
                    width: `${zone.size}px`,
                    height: `${zone.size}px`,
                  }}
                  className={`flex items-center justify-center rounded-full border text-center transition-all duration-200 ${ACCENT_STYLES[zone.accent]}`}
                >
                  <span className="font-mono text-[10px] font-semibold leading-tight px-1">
                    {zone.label.split(' ')[0]}
                  </span>
                </div>
                <span className="whitespace-nowrap rounded bg-black/80 px-1.5 py-0.5 text-[10px] font-medium text-zinc-300 border border-white/10">
                  {zone.label} · {zone.fingerRole}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-400">
            <span className="flex items-center gap-1.5">
              <Layers className="h-3.5 w-3.5 text-cyan-400" aria-hidden="true" />
              <span>Landscape phone view showing recommended touch zones</span>
            </span>
            <span className="font-mono text-zinc-300">
              Fire Size: {hud.fireButtonSize}
            </span>
          </div>
        </div>

        {/* Ergonomic Guidance Column */}
        <div className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <p className="text-sm leading-relaxed text-zinc-300">{hud.summary}</p>

            <div className="rounded-xl border border-white/10 bg-black/50 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-4 text-xs">
                <span className="text-zinc-400">Fire Button Size</span>
                <span className="font-mono font-semibold text-cyan-300 tabular-nums">
                  {hud.fireButtonSize}
                </span>
              </div>
              <div className="h-px bg-white/10" />
              <div className="flex flex-col gap-1 text-xs">
                <span className="text-zinc-400">Recommended Fire Zone</span>
                <span className="font-medium text-zinc-200">{hud.fireButtonPosition}</span>
              </div>
            </div>

            <ul className="space-y-2.5">
              {hud.ergonomicTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2.5 text-xs leading-relaxed text-zinc-300">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};
