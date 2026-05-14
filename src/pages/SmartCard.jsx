import SmartCardPreview from '../components/SmartCardPreview.jsx';
import CompanyMap from '../components/CompanyMap.jsx';

export default function SmartCard() {
  const demoProfile = {
    name: 'Adeel Shah',
    headline: 'AI‑focused CS undergrad • SWE / ML',
    educationLevel: 'Undergraduate',
    skills: ['C#', 'React', 'JavaScript', 'Python'],
    workEnv: 'Hybrid',
    culture: 'Collaborative',
  };

// Example candidate object shape (ensure it has location)
const candidate = {
  // ...existing fields
  location: {
    lat: 30.2672,
    lng: -97.7431,
  },
};

// Inside your JSX:
<div className="space-y-4">
  {/* existing Smart Card sections */}

  <CompanyMap candidate={candidate} baseMatchScore={match.matchScore} />
</div>

  return (
    <div className="space-y-3">
      <h1 className="text-2xl font-semibold tracking-tight">Smart Card 2.0 (demo)</h1>
      <p className="text-sm text-slate-300">
        This is what the Smart Card could look like when it’s actually accurate and user‑friendly.
      </p>
      <SmartCardPreview profile={demoProfile} />
    </div>
  );
}
