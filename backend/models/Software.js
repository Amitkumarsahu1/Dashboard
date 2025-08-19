import mongoose from "mongoose";

const softwareSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  url: String,
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" }
}, { timestamps: true });

export default mongoose.model("Software", softwareSchema);
