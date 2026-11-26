import React from 'react';
import { Smartphone, Cpu, Hand, ChevronDown, Sparkles, RotateCcw } from 'lucide-react';
import { FingerOption, RamOption } from '../types/sensitivity';
import { EXAMPLE_PHONES, RAM_OPTIONS } from '../utils/sensitivityEngine';

interface DeviceConfigCardProps {
  mobileName: string;
  onMobileNameChange: (name: string) => void;
  ram: RamOption;
  onRamChange: (ram: RamOption) => void;
  finger: FingerOption;
  onFingerChange: (finger: FingerOption) => void;
  nameError: string | null;
  mobileInputRef: React.RefObject<HTMLInputElement | null>;
  onGenerate: () => void;
  onReset: () => void;
}

export const DeviceConfigCard: React.FC<DeviceConfigCardProps> = ({
  mobileName,
  onMobileNameChange,
  ram,
  onRamChange,
  finger,
  onFingerChange,
  nameError,
  mobileInputRef,
  onGenerate,
  onReset,
}) => {
  return (
    <section
      id="device-setup"
      aria-labelledby="device-setup-heading"
      className="glass-panel rgb-border-glow rounded-2xl p-5 sm:p-7"
    >
      <div className="mb-6">
        <p className="text-xs font-medium tracking-wider text-cyan-400">
          Step 01 · Hardware &amp; Grip Profile
        </p>
        <h2
          id="device-setup-heading"
          className="font-display mt-1 text-2xl font-bold tracking-wide text-white"
        >
          Device &amp; Control Setup
        </h2>
        <p className="mt-1.5 text-sm text-zinc-400">
          Enter any mobile phone model, pick your RAM capacity, and choose your finger playstyle.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Mobile Name Manual Input */}
        <div className="lg:col-span-5">
          <label
            htmlFor="mobile-name-input"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-200"
          >
            <Smartphone className="h-4 w-4 text-cyan-400" aria-hidden="true" />
            <span>Mobile Name</span>
          </label>
          <input
            ref={mobileInputRef}
            id="mobile-name-input"
            type="text"
            value={mobileName}
            onChange={(e) => onMobileNameChange(e.target.value)}
            placeholder="e.g. Samsung M14, Redmi Note 12, Realme C55..."
            maxLength={64}
            aria-invalid={Boolean(nameError)}
            aria-describedby={nameError ? 'mobile-name-error' : 'mobile-name-hint'}
            className={`w-full min-h-[48px] rounded-xl border bg-black/70 px-4 py-3 text-sm text-white placeholder-zinc-500 transition-all focus:outline-none focus:ring-2 ${
              nameError
                ? 'border-rose-500/80 focus:border-rose-400 focus:ring-rose-500/30'
                : 'border-white/15 focus:border-cyan-400 focus:ring-cyan-400/25'
            }`}
          />
          {nameError ? (
            <p id="mobile-name-error" role="alert" className="mt-2 text-xs font-medium text-rose-400">
              {nameError}
            </p>
          ) : (
            <div id="mobile-name-hint" className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-zinc-400">
              <span>Examples:</span>
              {EXAMPLE_PHONES.map((phone, idx) => (
                <React.Fragment key={phone}>
                  <button
                    type="button"
                    onClick={() => onMobileNameChange(phone)}
                    className="text-zinc-300 underline decoration-white/20 underline-offset-4 hover:text-cyan-300 hover:decoration-cyan-400 transition-colors cursor-pointer"
                  >
                    {phone}
                  </button>
                  {idx < EXAMPLE_PHONES.length - 1 && (
                    <span className="text-zinc-600" aria-hidden="true">
                      ·
                    </span>
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {/* RAM Selection Dropdown */}
        <div className="lg:col-span-3">
          <label
            htmlFor="ram-select"
            className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-200"
          >
            <Cpu className="h-4 w-4 text-purple-400" aria-hidden="true" />
            <span>RAM Selection</span>
          </label>
          <div className="relative">
            <select
              id="ram-select"
              value={ram}
              onChange={(e) => onRamChange(e.target.value as RamOption)}
              className="w-full min-h-[48px] appearance-none rounded-xl border border-white/15 bg-black/75 px-4 py-3 pr-10 text-sm font-medium text-white transition-all focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-400/25 cursor-pointer"
            >
              {RAM_OPTIONS.map((option) => (
                <option key={option} value={option} className="bg-zinc-950 text-white">
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2.5 text-xs text-zinc-400">
            Select your phone&apos;s RAM to tune swipe pacing.
          </p>
        </div>

        {/* Finger Selection */}
        <div className="lg:col-span-4">
          <span className="mb-2 flex items-center gap-2 text-sm font-semibold text-zinc-200">
            <Hand className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            <span>Finger Selection</span>
          </span>
          <div
            role="radiogroup"
            aria-label="Finger Configuration"
            className="grid grid-cols-2 gap-3"
          >
            {(['2 Finger', '3 Finger'] as FingerOption[]).map((option) => {
              const isSelected = finger === option;
              return (
                <button
                  key={option}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => onFingerChange(option)}
                  className={`min-h-[48px] rounded-xl border px-3 py-2.5 text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 ${
                    isSelected
                      ? 'border-cyan-400/80 bg-cyan-500/15 text-white shadow-[0_0_20px_-6px_rgba(0,229,255,0.6)]'
                      : 'border-white/15 bg-black/55 text-zinc-300 hover:border-white/30 hover:bg-white/5'
                  }`}
                >
                  <div className="font-display text-sm font-bold tracking-wide whitespace-nowrap">
                    {option}
                  </div>
                  <div className="mt-0.5 text-xs text-zinc-400 whitespace-nowrap">
                    {option === '2 Finger' ? 'Classic Thumb' : 'Claw Hybrid'}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-2.5 text-xs text-zinc-400">
            Updates HUD recommendations automatically.
          </p>
        </div>
      </div>

      {/* Primary Generate & Reset Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
        <p className="text-xs text-zinc-400">
          Enter your mobile name and click <span className="font-semibold text-zinc-200">Generate Settings</span> to view your tailored sensitivity profile.
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onReset}
            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-semibold text-zinc-200 transition-all hover:border-rose-400/60 hover:bg-rose-500/15 hover:text-rose-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Reset Settings</span>
          </button>

          <button
            type="button"
            onClick={onGenerate}
            className="rgb-button-glow min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Generate Settings</span>
          </button>
        </div>
      </div>
    </section>
  );
};
