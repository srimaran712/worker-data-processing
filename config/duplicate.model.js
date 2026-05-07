
import mongoose from "mongoose";

const duplicateSchema = new mongoose.Schema({
  phoneNumber: String,
  timestamp: Date,
  speed: Number
});

export default mongoose.model(
  "DuplicateRecord",
  duplicateSchema
);