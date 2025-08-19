import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  experienceYears: { type: Number, required: true },
  resumeUrl: { type: String },
  status: { type: String, enum: ['Applied','Interview','Offer','Rejected'], default: 'Applied' },
}, { timestamps: true });

export default mongoose.model("Application", applicationSchema);
