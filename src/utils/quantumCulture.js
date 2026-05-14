// Quantum-inspired culture fit engine
// Uses simple vectors + weighted scoring to simulate “quantum state overlap”

const CULTURE_VECTORS = {
  Collaborative: [1, 0.8, 0.6],
  Independent: [0.4, 1, 0.5],
  'Fast-paced': [0.7, 0.6, 1],
  Structured: [0.5, 0.9, 0.7],
};

const COMPANY_CULTURES = [
  { name: 'DeepStack AI Labs', culture: 'Collaborative', env: 'Hybrid' },
  { name: 'QuantumEdge Systems', culture: 'Fast-paced', env: 'Onsite' },
  { name: 'CloudCraft Studio', culture: 'Remote', env: 'Remote' },
  { name: 'SignalGrid Analytics', culture: 'Structured', env: 'Hybrid' },
];

function dot(a, b) {
  return a.reduce((sum, v, i) => sum + v * (b[i] || 0), 0);
}

function normalize(v) {
  const mag = Math.sqrt(dot(v, v)) || 1;
  return v.map((x) => x / mag);
}

export function quantumCultureFit(profile) {
  const userVec = CULTURE_VECTORS[profile.culture] || [0.6, 0.6, 0.6];
  const userNorm = normalize(userVec);

  const results = COMPANY_CULTURES.map((company) => {
    const compVec = CULTURE_VECTORS[company.culture] || [0.6, 0.6, 0.6];
    const compNorm = normalize(compVec);
    const overlap = dot(userNorm, compNorm); // “state overlap”
    const score = Math.floor(overlap * 100);

    return {
      ...company,
      score,
    };
  });

  // Sort best first
  results.sort((a, b) => b.score - a.score);

  return results;
}