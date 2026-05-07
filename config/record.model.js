import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
  phoneNumber: String,
  timestamp: Date,
  speed: Number
});

// Im doing indexing
recordSchema.index(
  {
    phoneNumber: 1,
    timestamp: 1
  },
  {
    unique: true
  }
);

export default mongoose.model(
  "Record",
  recordSchema
);