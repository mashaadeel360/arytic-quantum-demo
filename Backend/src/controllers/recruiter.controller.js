import RecruiterSubmission from "../models/RecruiterSubmission.js";

export const submitCandidate = async (req, res) => {
  try {
    const submission = await RecruiterSubmission.create(req.body);
    res.json(submission);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getSubmissions = async (req, res) => {
  try {
    const submissions = await RecruiterSubmission.find()
      .populate("recruiterId")
      .populate("candidateId")
      .populate("jobId");

    res.json(submissions);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
