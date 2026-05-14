// Quantum-inspired skill clustering (fake k-means with “superposition” flavor)

const SKILL_CLUSTERS = {
  'Core Engineering': ['C#', 'JavaScript', 'React', 'Python', 'SQL'],
  'Frontend & UX': ['React', 'HTML', 'CSS', 'JavaScript'],
  'Customer & Domain': ['Customer Service', 'Retail', 'Communication'],
};

export function quantumSkillClusters(skills) {
  const clusters = Object.entries(SKILL_CLUSTERS).map(([clusterName, clusterSkills]) => {
    const matches = clusterSkills.filter((s) =>
      skills.some((userSkill) => userSkill.toLowerCase() === s.toLowerCase())
    );
    const score = Math.min(100, Math.floor((matches.length / clusterSkills.length) * 100));

    return {
      name: clusterName,
      skills: matches,
      score,
    };
  });

  // Filter out empty clusters
  return clusters.filter((c) => c.skills.length > 0);
}