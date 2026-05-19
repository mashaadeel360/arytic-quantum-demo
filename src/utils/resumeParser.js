// Quantum-inspired resume parser
// Simulates Grover-style search (√N boost) + QAOA-style optimization scoring

// --- Skill database (expand anytime) ---
const SKILL_DB = [
  'C#', 'JavaScript', 'React', 'Node', 'Python', 'SQL', 'HTML', 'CSS',
  'Customer Service', 'Retail', 'Communication', 'Leadership', 'Teamwork'
];

// --- Education keywords ---
const EDUCATION_DB = [
  'High School', 'Diploma', 'Associate', 'Undergraduate', 'Bachelor',
  'Bachelors', 'BS', 'BSc', 'Masters', 'MS', 'MSc', 'PhD'
];

// --- Experience keywords ---
const EXPERIENCE_DB = [
  'Intern', 'Internship', 'Software Engineer', 'Developer', 'Cashier',
  'Sales Associate', 'Customer Service Representative'
];

// √N quantum boost function
function quantumBoost(n) {
  return Math.sqrt(n) * 10; // Tunable
}

// Weighted scoring (QAOA-inspired)
function weightedScore(matches, total, weight) {
  if (total === 0) return 0;
  return (matches / total) * 100 * weight;
}

// Extract matches from text
function extractMatches(text, db) {
  const matches = db.filter((item) =>
    text.toLowerCase().includes(item.toLowerCase())
  );
  return matches;
}

// Main parser
export function quantumResumeParser(fileText) {
  const text = fileText || '';

  // Extract skills
  const skillMatches = extractMatches(text, SKILL_DB);
  const skillScore = weightedScore(skillMatches.length, SKILL_DB.length, 0.5);

  // Extract education
  const eduMatches = extractMatches(text, EDUCATION_DB);
  const eduScore = weightedScore(eduMatches.length, EDUCATION_DB.length, 0.3);

  // Extract experience
  const expMatches = extractMatches(text, EXPERIENCE_DB);
  const expScore = weightedScore(expMatches.length, EXPERIENCE_DB.length, 0.2);

  // Quantum-inspired final score
  const quantumScore = Math.floor(
    skillScore +
    eduScore +
    expScore +
    quantumBoost(skillMatches.length)
  );

  return {
    skills: skillMatches,
    education: eduMatches[0] || 'Unknown',
    experience: expMatches,
    confidence: Math.min(100, quantumScore),
    explanation: `Quantum-inspired parsing detected ${skillMatches.length} skills, ${eduMatches.length} education signals, and ${expMatches.length} experience indicators.`,
  };
}