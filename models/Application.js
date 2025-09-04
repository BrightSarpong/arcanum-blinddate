import mongoose from "mongoose";

const ApplicationSchema = new mongoose.Schema({
  name: { type: String, required: true },
  programme: { type: String, required: true },
  year: { type: String, required: true },
  phone: { type: String, required: true, unique: true },
  gender: { type: String, enum: ["Male", "Female"], required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("Application", ApplicationSchema);
