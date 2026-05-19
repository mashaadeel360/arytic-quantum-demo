export const matchSkills = async (req, res) => {
  try {
    const { candidateSkills, jobSkills } = req.body;

    const matches = candidateSkills.filter(skill =>
      jobSkills.includes(skill)
    );

    const score = Math.round((matches.length / jobSkills.length) * 100);

    res.json({ score, matches });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const matchCulture = async (req, res) => {
  try {
    const { candidateCulture, jobCulture } = req.body;

    const score = candidateCulture === jobCulture ? 100 : 50;

    res.json({ score });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
