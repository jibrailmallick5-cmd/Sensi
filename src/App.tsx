import React, { useEffect, useRef, useState } from 'react';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Navbar } from './components/Navbar';
import { DeviceConfigCard } from './components/DeviceConfigCard';
import { HudRecommendationPanel } from './components/HudRecommendationPanel';
import { SensitivityEditor } from './components/SensitivityEditor';
import { SavedProfilesPanel } from './components/SavedProfilesPanel';
import {
  FingerOption,
  RamOption,
  SensitivityProfile,
  SensitivityValues,
} from './types/sensitivity';
import {
  createSavedProfile,
  DEFAULT_SENSITIVITY,
  formatProfileForClipboard,
  generateRecommendedSensitivity,
} from './utils/sensitivityEngine';

const SAVED_PROFILES_KEY = 'sensipro_saved_profiles_v1';
const ACTIVE_DRAFT_KEY = 'sensipro_active_draft_v1';

interface ActiveDraft {
  mobileName: string;
  ram: RamOption;
  finger: FingerOption;
  values: SensitivityValues;
  recommendedValues: SensitivityValues;
  dpiRangeLabel: string;
  tuningSummary: string;
  hasGenerated: boolean;
}

function loadSavedProfiles(): SensitivityProfile[] {
  try {
    const raw = localStorage.getItem(SAVED_PROFILES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function loadActiveDraft(): ActiveDraft | null {
  try {
    const raw = localStorage.getItem(ACTIVE_DRAFT_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as ActiveDraft;
  } catch {
    return null;
  }
}

export default function App() {
  const initialDraft = loadActiveDraft();
  const initialRec = generateRecommendedSensitivity(
    initialDraft?.ram ?? '6GB RAM',
    initialDraft?.finger ?? '2 Finger'
  );

  const [mobileName, setMobileName] = useState<string>(
    initialDraft?.mobileName ?? ''
  );
  const [ram, setRam] = useState<RamOption>(initialDraft?.ram ?? '6GB RAM');
  const [finger, setFinger] = useState<FingerOption>(
    initialDraft?.finger ?? '2 Finger'
  );
  const [values, setValues] = useState<SensitivityValues>(
    initialDraft?.values ?? initialRec.values
  );
  const [recommendedValues, setRecommendedValues] = useState<SensitivityValues>(
    initialDraft?.recommendedValues ?? initialRec.values
  );
  const [dpiRangeLabel, setDpiRangeLabel] = useState<string>(
    initialDraft?.dpiRangeLabel ?? initialRec.dpiRangeLabel
  );
  const [tuningSummary, setTuningSummary] = useState<string>(
    initialDraft?.tuningSummary ?? initialRec.tuningSummary
  );
  const [hasGenerated, setHasGenerated] = useState<boolean>(
    initialDraft?.hasGenerated ?? false
  );
  const [savedProfiles, setSavedProfiles] = useState<SensitivityProfile[]>(() =>
    loadSavedProfiles()
  );

  const [nameError, setNameError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [savedJustNow, setSavedJustNow] = useState(false);
  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'info';
  } | null>(null);

  const mobileInputRef = useRef<HTMLInputElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = (message: string, type: 'success' | 'info' = 'success') => {
    setToast({ message, type });
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleMobileNameChange = (name: string) => {
    setMobileName(name);
    if (nameError && name.trim().length > 0) {
      setNameError(null);
    }
  };

  const applyRecommendation = (nextRam: RamOption, nextFinger: FingerOption) => {
    const rec = generateRecommendedSensitivity(nextRam, nextFinger);
    setRecommendedValues(rec.values);
    setValues(rec.values);
    setDpiRangeLabel(rec.dpiRangeLabel);
    setTuningSummary(rec.tuningSummary);
  };

  const handleRamChange = (nextRam: RamOption) => {
    setRam(nextRam);
    applyRecommendation(nextRam, finger);
  };

  const handleFingerChange = (nextFinger: FingerOption) => {
    setFinger(nextFinger);
    applyRecommendation(ram, nextFinger);
  };

  const handleGenerate = () => {
    const trimmed = mobileName.trim();
    if (!trimmed) {
      setNameError(
        'Please type your mobile name first (e.g. Samsung M14, Redmi Note 12).'
      );
      mobileInputRef.current?.focus();
      mobileInputRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
      return;
    }

    setNameError(null);
    applyRecommendation(ram, finger);
    setHasGenerated(true);
    showToast(`Generated sensitivity profile for ${trimmed} (${ram}, ${finger})`);

    window.setTimeout(() => {
      const sensitivitySection = document.getElementById('sensitivity-settings');
      sensitivitySection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleReset = () => {
    const defaultRam: RamOption = '6GB RAM';
    const defaultFinger: FingerOption = '2 Finger';
    const rec = generateRecommendedSensitivity(defaultRam, defaultFinger);

    setMobileName('');
    setNameError(null);
    setRam(defaultRam);
    setFinger(defaultFinger);
    setValues(DEFAULT_SENSITIVITY);
    setRecommendedValues(rec.values);
    setDpiRangeLabel(rec.dpiRangeLabel);
    setTuningSummary(rec.tuningSummary);
    setHasGenerated(false);
    setCopied(false);
    setSavedJustNow(false);

    try {
      localStorage.removeItem(ACTIVE_DRAFT_KEY);
    } catch {
      // ignore storage errors
    }

    showToast('Form and sensitivity values cleared', 'info');
  };

  const handleSave = () => {
    const deviceLabel = mobileName.trim() || 'Custom Mobile Device';
    const draft: ActiveDraft = {
      mobileName: deviceLabel,
      ram,
      finger,
      values,
      recommendedValues,
      dpiRangeLabel,
      tuningSummary,
      hasGenerated: true,
    };

    const newProfile = createSavedProfile(
      deviceLabel,
      ram,
      finger,
      values,
      recommendedValues,
      dpiRangeLabel,
      tuningSummary
    );

    const updatedProfiles = [
      newProfile,
      ...savedProfiles.filter(
        (p) =>
          !(
            p.mobileName.toLowerCase() === deviceLabel.toLowerCase() &&
            p.ram === ram &&
            p.finger === finger
          )
      ),
    ].slice(0, 12);

    setSavedProfiles(updatedProfiles);
    setHasGenerated(true);
    if (!mobileName.trim()) {
      setMobileName(deviceLabel);
    }

    try {
      localStorage.setItem(ACTIVE_DRAFT_KEY, JSON.stringify(draft));
      localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(updatedProfiles));
    } catch {
      // ignore storage quota errors
    }

    setSavedJustNow(true);
    window.setTimeout(() => setSavedJustNow(false), 2000);
    showToast(`Saved settings for ${deviceLabel}`);
  };

  const copyTextToClipboard = async (text: string) => {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      return true;
    } catch {
      return false;
    }
  };

  const handleCopy = async () => {
    const formatted = formatProfileForClipboard({
      mobileName,
      ram,
      finger,
      values,
    });
    const ok = await copyTextToClipboard(formatted);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
      showToast('Sensitivity settings copied to clipboard');
    } else {
      showToast('Could not access clipboard automatically', 'info');
    }
  };

  const handleLoadProfile = (profile: SensitivityProfile) => {
    setMobileName(profile.mobileName);
    setRam(profile.ram);
    setFinger(profile.finger);
    setValues(profile.values);
    setRecommendedValues(profile.recommendedValues);
    setDpiRangeLabel(profile.dpiRangeLabel);
    setTuningSummary(profile.tuningSummary);
    setHasGenerated(true);
    setNameError(null);

    try {
      localStorage.setItem(
        ACTIVE_DRAFT_KEY,
        JSON.stringify({
          mobileName: profile.mobileName,
          ram: profile.ram,
          finger: profile.finger,
          values: profile.values,
          recommendedValues: profile.recommendedValues,
          dpiRangeLabel: profile.dpiRangeLabel,
          tuningSummary: profile.tuningSummary,
          hasGenerated: true,
        })
      );
    } catch {
      // ignore storage errors
    }

    showToast(`Loaded profile: ${profile.mobileName}`);
    const topEl = document.getElementById('device-setup');
    topEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleCopyProfile = async (profile: SensitivityProfile) => {
    const formatted = formatProfileForClipboard({
      mobileName: profile.mobileName,
      ram: profile.ram,
      finger: profile.finger,
      values: profile.values,
    });
    const ok = await copyTextToClipboard(formatted);
    if (ok) {
      showToast(`Copied ${profile.mobileName} profile`);
    }
  };

  const handleDeleteProfile = (id: string) => {
    const updated = savedProfiles.filter((p) => p.id !== id);
    setSavedProfiles(updated);
    try {
      localStorage.setItem(SAVED_PROFILES_KEY, JSON.stringify(updated));
    } catch {
      // ignore storage errors
    }
    showToast('Saved profile removed', 'info');
  };

  return (
    <div id="top" className="relative min-h-screen bg-black text-zinc-100">
      {/* Full-Viewport Realistic Building Background + Pure Black Scrim + RGB Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#020204]"
      >
        <img
          src="/src/assets/images/futuristic_building_backdrop_1795677720698.jpg"
          alt="Futuristic night skyscraper architecture backdrop"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-70"
        />
        {/* Deep Obsidian & Pure Black Contrast Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/95" />
        <div className="absolute inset-0 bg-radial from-transparent via-black/35 to-black/90" />

        {/* Animated RGB Ambient Glow Orbs */}
        <div
          className="absolute -left-24 top-16 h-80 w-80 rounded-full bg-rose-600/20 blur-[120px]"
          style={{ animation: 'rgb-ambient-pulse 9s ease-in-out infinite' }}
        />
        <div
          className="absolute right-0 top-1/4 h-96 w-96 rounded-full bg-cyan-500/20 blur-[140px]"
          style={{ animation: 'rgb-ambient-pulse 11s ease-in-out infinite 2s' }}
        />
        <div
          className="absolute bottom-16 left-1/4 h-80 w-80 rounded-full bg-purple-600/20 blur-[130px]"
          style={{ animation: 'rgb-ambient-pulse 10s ease-in-out infinite 4s' }}
        />
        <div
          className="absolute bottom-0 right-1/4 h-72 w-72 rounded-full bg-emerald-500/15 blur-[130px]"
          style={{ animation: 'rgb-ambient-pulse 12s ease-in-out infinite 1s' }}
        />
      </div>

      {/* Main Content Foreground */}
      <div className="relative z-10 flex min-h-screen flex-col">
        <Navbar onQuickGenerate={handleGenerate} />

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-16 pt-8 sm:px-6 sm:pt-12">
          {/* Hero Header */}
          <motion.section
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 sm:mb-10"
          >
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-7">
              <div className="rgb-border-glow h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-black sm:h-28 sm:w-28">
                <img
                  src="/assets/aistudio/IMG_20261126_131005_4866d957.jpg"
                  alt="SENSI PRO official app photo"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center scale-110"
                />
              </div>
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wider text-cyan-400">
                  SENSI PRO · Mobile Aim &amp; HUD Configurator
                </p>
                <h1
                  className="font-display mt-2 text-3xl font-bold tracking-tight text-white sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  Custom <span className="rgb-gradient-text">Gaming Sensitivity</span> &amp; HUD Studio
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Type any mobile model, choose your RAM capacity and finger grip, and generate a balanced sensitivity profile with DPI and HUD placement recommendations. Save locally and copy in one tap.
                </p>
                <div className="rgb-bar mt-5 h-0.5 w-36 rounded-full" />
              </div>
            </div>
          </motion.section>

          {/* Configurator Stack */}
          <div className="space-y-6 sm:space-y-8">
            <DeviceConfigCard
              mobileName={mobileName}
              onMobileNameChange={handleMobileNameChange}
              ram={ram}
              onRamChange={handleRamChange}
              finger={finger}
              onFingerChange={handleFingerChange}
              nameError={nameError}
              mobileInputRef={mobileInputRef}
              onGenerate={handleGenerate}
              onReset={handleReset}
            />

            {hasGenerated && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <SensitivityEditor
                  mobileName={mobileName}
                  ram={ram}
                  finger={finger}
                  values={values}
                  dpiRangeLabel={dpiRangeLabel}
                  tuningSummary={tuningSummary}
                  hasGenerated={hasGenerated}
                  copied={copied}
                  savedJustNow={savedJustNow}
                  onGenerate={handleGenerate}
                  onReset={handleReset}
                  onSave={handleSave}
                  onCopy={handleCopy}
                />
              </motion.div>
            )}

            <HudRecommendationPanel
              finger={finger}
              onFingerChange={handleFingerChange}
            />

            <SavedProfilesPanel
              profiles={savedProfiles}
              onLoadProfile={handleLoadProfile}
              onCopyProfile={handleCopyProfile}
              onDeleteProfile={handleDeleteProfile}
            />
          </div>
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-white/10 bg-black/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-xs text-zinc-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <span className="font-display inline-flex items-center gap-2 font-semibold tracking-wide text-zinc-200">
              <span className="h-6 w-6 overflow-hidden rounded-md border border-cyan-400/50 bg-black shrink-0">
                <img
                  src="/assets/aistudio/IMG_20261126_131005_4866d957.jpg"
                  alt="SENSI PRO icon"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center scale-110"
                />
              </span>
              <span>SENSI PRO</span>
            </span>
            <p className="max-w-2xl leading-relaxed">
              Recommendations are calculated from your selected RAM and finger grip for manual entry in your game settings. SENSI PRO does not read device telemetry or directly modify game or system files.
            </p>
          </div>
        </footer>
      </div>

      {/* Subtle Bottom-Right Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 z-50 flex max-w-sm items-center gap-2.5 rounded-xl border border-cyan-400/40 bg-black/90 px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-[0_0_25px_-5px_rgba(0,229,255,0.5)] backdrop-blur-xl"
        >
          {toast.type === 'success' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0 text-cyan-400" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
