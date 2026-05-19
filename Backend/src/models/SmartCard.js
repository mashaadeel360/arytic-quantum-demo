import mongoose from "mongoose";

const smartCardSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    headline: String,
    educationLevel: String,
    skills: { type: [String], default: [] },
    workEnv: String,
    culture: String,
    videoUrl: String,
    certifications: [String],
    completeness: Number
  },
  { timestamps: true }
);

export default mongoose.model("SmartCard", smartCardSchema);
