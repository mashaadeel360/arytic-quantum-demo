import mongoose from "mongoose";

const recruiterSubmissionSchema = new mongoose.Schema(
  {
    recruiterId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    candidateId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: "Job", required: true },
    notes: String,
    status: { type: String, default: "submitted" }
  },
  { timestamps: true }
);

export default mongoose.model("RecruiterSubmission", recruiterSubmissionSchema);
