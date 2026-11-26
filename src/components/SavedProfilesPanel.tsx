import React from 'react';
import { Bookmark, Copy, Trash2, Upload } from 'lucide-react';
import { SensitivityProfile } from '../types/sensitivity';

interface SavedProfilesPanelProps {
  profiles: SensitivityProfile[];
  onLoadProfile: (profile: SensitivityProfile) => void;
  onCopyProfile: (profile: SensitivityProfile) => void;
  onDeleteProfile: (id: string) => void;
}

export const SavedProfilesPanel: React.FC<SavedProfilesPanelProps> = ({
  profiles,
  onLoadProfile,
  onCopyProfile,
  onDeleteProfile,
}) => {
  return (
    <section
      id="saved-profiles"
      aria-labelledby="saved-profiles-heading"
      className="glass-panel rgb-border-glow rounded-2xl p-5 sm:p-7"
    >
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-wider text-blue-400">
            Local Storage Vault · Persistent Profiles
          </p>
          <h2
            id="saved-profiles-heading"
            className="font-display mt-1 text-2xl font-bold tracking-wide text-white"
          >
            Saved Sensitivity Profiles
          </h2>
        </div>
        <span className="font-mono text-xs text-zinc-400 tabular-nums">
          {profiles.length} {profiles.length === 1 ? 'profile' : 'profiles'} saved
        </span>
      </div>

      {profiles.length === 0 ? (
        <div className="mt-6 flex flex-col items-center justify-center rounded-xl border border-dashed border-white/15 bg-black/40 px-6 py-10 text-center">
          <Bookmark className="h-7 w-7 text-zinc-500" aria-hidden="true" />
          <p className="mt-3 text-sm font-medium text-zinc-200">
            No sensitivity profiles saved yet
          </p>
          <p className="mt-1 max-w-md text-xs text-zinc-400">
            Enter your mobile model, tune your sensitivity sliders, and click Save Settings to store your configuration locally in this browser.
          </p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {profiles.map((profile) => {
            const formattedDate = new Date(profile.updatedAt).toLocaleDateString(
              undefined,
              { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }
            );
            return (
              <article
                key={profile.id}
                className="flex flex-col justify-between rounded-xl border border-white/12 bg-black/60 p-4 transition-colors hover:border-cyan-400/40"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="font-display text-lg font-bold text-white">
                        {profile.mobileName || 'Custom Mobile Device'}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                        <span className="text-cyan-300 font-medium">{profile.ram}</span>
                        <span aria-hidden="true">·</span>
                        <span>{profile.finger}</span>
                        <span aria-hidden="true">·</span>
                        <span>{formattedDate}</span>
                      </div>
                    </div>
                    <span className="font-mono text-xs font-semibold text-purple-300 tabular-nums shrink-0">
                      {profile.values.dpi} DPI
                    </span>
                  </div>

                  <dl className="mt-4 grid grid-cols-4 gap-2 border-t border-white/10 pt-3 text-center">
                    <div>
                      <dt className="text-[11px] text-zinc-400">General</dt>
                      <dd className="font-mono text-sm font-semibold text-white tabular-nums">
                        {profile.values.general}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-zinc-400">Red Dot</dt>
                      <dd className="font-mono text-sm font-semibold text-white tabular-nums">
                        {profile.values.redDot}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-zinc-400">2X / 4X</dt>
                      <dd className="font-mono text-sm font-semibold text-white tabular-nums">
                        {profile.values.scope2x}/{profile.values.scope4x}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] text-zinc-400">Aim</dt>
                      <dd className="font-mono text-sm font-semibold text-white tabular-nums">
                        {profile.values.aimSensitivity}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-4 flex items-center gap-2 border-t border-white/10 pt-3">
                  <button
                    type="button"
                    onClick={() => onLoadProfile(profile)}
                    className="min-h-[38px] flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-3 py-1.5 text-xs font-semibold text-cyan-200 hover:bg-cyan-500/25 transition-colors cursor-pointer"
                  >
                    <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Load</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onCopyProfile(profile)}
                    className="min-h-[38px] inline-flex items-center justify-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteProfile(profile.id)}
                    aria-label={`Delete saved profile for ${profile.mobileName || 'Custom Mobile Device'}`}
                    className="min-h-[38px] inline-flex items-center justify-center rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-zinc-400 hover:border-rose-500/50 hover:bg-rose-500/15 hover:text-rose-300 transition-colors cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
