// Quantum-inspired matching logic for demo purposes.
// This simulates Grover-style search + QAOA-style optimization scoring.

export function quantumInspiredMatch(profile) {
  // Weighting system (you can tune these)
  const weights = {
    skills: 0.45,
    education: 0.20,
    culture: 0.20,
    workEnv: 0.15,
  };

  // Skill score (simulated Grover search: √N boost)
  const skillCount = profile.skills.length;
  const skillScore = Math.min(100, Math.floor(Math.sqrt(skillCount) * 25));

  // Education score
  const educationScore = profile.educationLevel ? 100 : 40;

  // Culture fit score
  const cultureScore = {
    Collaborative: 95,
    Independent: 80,
    'Fast-paced': 85,
    Structured: 75,
  }[profile.culture] || 70;

  // Work environment score
  const workEnvScore = {
    Hybrid: 95,
    Remote: 90,
    Onsite: 80,
  }[profile.workEnv] || 70;

  // Weighted final score (QAOA-inspired)
  const finalScore = Math.floor(
    skillScore * weights.skills +
      educationScore * weights.education +
      cultureScore * weights.culture +
      workEnvScore * weights.workEnv
  );

  return {
    matchScore: finalScore,
    explanation: `Quantum-inspired optimization suggests you match well with ${profile.workEnv.toLowerCase()} teams that value ${profile.culture.toLowerCase()} culture.`,
  };
}
