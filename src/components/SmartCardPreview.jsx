import React from 'react';
import { quantumInspiredMatch } from '../utils/quantumMatching.js';

export default function SmartCardPreview({ profile }) {
  const completeness =
    (profile.name ? 15 : 0) +
    (profile.headline ? 15 : 0) +
    (profile.educationLevel ? 20 : 0) +
    (profile.skills.length ? 30 : 0) +
    (profile.workEnv ? 10 : 0) +
    (profile.culture ? 10 : 0);

  // NEW: Quantum-inspired matching calculation
  const quantum = quantumInspiredMatch(profile);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-4">
      <h2 className="text-sm font-semibold mb-2">Smart Card preview</h2>
      <p className="text-xs text-slate-400 mb-3">
        Clean, honest, and actually useful for matching.
      </p>

      <div className="rounded-lg border border-slate-800 bg-slate-950 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-semibold">{profile.name || 'Your name'}</p>
            <p className="text-xs text-slate-400">
              {profile.headline || 'AI‑focused CS student • Early‑career SWE / ML'}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Profile score</p>
            <p className="text-lg font-semibold text-indigo-400">{completeness}%</p>
          </div>
        </div>

        <div className="space-y-1 text-xs">
          <p className="text-slate-400">Education</p>
          <p className="text-slate-200">
            {profile.educationLevel || 'Not set — undergrad and non‑traditional paths supported.'}
          </p>
        </div>

        <div className="space-y-1 text-xs">
          <p className="text-slate-400">Top skills</p>
          <div className="flex flex-wrap gap-1">
            {(profile.skills.length ? profile.skills : ['C#', 'React', 'JavaScript']).map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-100"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-md bg-slate-900 border border-slate-800 p-2">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Work environment</p>
            <p className="text-slate-100">{profile.workEnv}</p>
          </div>
          <div className="rounded-md bg-slate-900 border border-slate-800 p-2">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Culture fit</p>
            <p className="text-slate-100">{profile.culture}</p>
          </div>
        </div>

        <div className="mt-2 rounded-md bg-indigo-500/10 border border-indigo-500/40 p-2 text-xs">
          <p className="text-[10px] uppercase tracking-wide text-indigo-300 mb-1">
            Suggested companies (demo)
          </p>
          <p className="text-slate-100">
            Based on your skills and culture preferences, you’d likely match well with{' '}
            <span className="font-semibold">AI‑driven, engineering‑focused teams</span> that support{' '}
            <span className="font-semibold">{profile.workEnv.toLowerCase()}</span> work.
          </p>
        </div>

        {/* NEW: Quantum-Inspired Match Score */}
        <div className="mt-2 rounded-md bg-purple-500/10 border border-purple-500/40 p-2 text-xs">
          <p className="text-[10px] uppercase tracking-wide text-purple-300 mb-1">
            Quantum‑Inspired Match Score
          </p>
          <p className="text-slate-100 text-sm font-semibold">{quantum.matchScore}% match</p>
          <p className="text-slate-300 mt-1">{quantum.explanation}</p>
        </div>
      </div>
    </div>
  );
}