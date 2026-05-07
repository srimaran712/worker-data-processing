
import mongoose from "mongoose";

const duplicateSchema = new mongoose.Schema({
  phoneNumber: String,
  date: String,
  time: String,
  speed: Number
});

export default mongoose.model(
  "DuplicateRecord",
  duplicateSchema
);