import { quantumInspiredMatch } from '../utils/quantumMatching.js';
import { quantumCultureFit } from '../utils/quantumCulture.js';
import { quantumSkillClusters } from '../utils/skillClustering.js';
import TalentDensityMap from '../components/TalentDensityMap.jsx';

<TalentDensityMap candidates={CANDIDATES} />

const CANDIDATES = [
  {
    id: 1,
    name: 'Aadeel Shah',
    headline: 'AI-focused CS undergrad • SWE / ML',
    educationLevel: 'Undergraduate',
    skills: ['C++', 'React', 'JavaScript', 'Python'],
    workEnv: 'Hybrid',
    culture: 'Collaborative',
    location: { lat: 30.2672, lng: -97.7431 },
  },
  {
    id: 2,
    name: 'Maya Patel',
    headline: 'Full-stack dev • Product-minded',
    educationLevel: 'Bachelor',
    skills: ['JavaScript', 'React', 'Node', 'SQL'],
    workEnv: 'Remote',
    culture: 'Independent',
     location: { lat: 30.3001, lng: -97.7000 },
  },
];

export default function RecruiterDashboard() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold tracking-tight">Recruiter dashboard (quantum demo)</h1>
      <p className="text-sm text-slate-300">
        View candidates with quantum-inspired match scores, culture fit, and skill clusters.
      </p>

      <div className="space-y-3">
        {CANDIDATES.map((c) => {
          const match = quantumInspiredMatch(c);
          const culture = quantumCultureFit(c)[0];
          const clusters = quantumSkillClusters(c.skills);

          return (
            <div
              key={c.id}
              className="rounded-xl border border-slate-800 bg-slate-900/70 p-4 space-y-2"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold">{c.name}</p>
                  <p className="text-xs text-slate-400">{c.headline}</p>
                </div>
                <div className="text-right text-xs">
                  <p className="text-[10px] uppercase tracking-wide text-slate-400">
                    Quantum Match
                  </p>
                  <p className="text-lg font-semibold text-indigo-400">
                    {match.matchScore}%
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-300">
                <span className="font-semibold">Culture fit:</span>{' '}
                {culture.name} ({culture.score}%)
              </p>

              <div className="text-xs">
                <p className="text-[10px] uppercase tracking-wide text-slate-400 mb-1">
                  Skill clusters
                </p>
                <div className="flex flex-wrap gap-2">
                  {clusters.map((cluster) => (
                    <span
                      key={cluster.name}
                      className="rounded-full bg-slate-800 px-2 py-0.5 text-[11px] text-slate-100"
                    >
                      {cluster.name} ({cluster.score}%)
                    </span>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}