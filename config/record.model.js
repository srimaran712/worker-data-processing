import mongoose from "mongoose";

const recordSchema = new mongoose.Schema({
  phoneNumber: String,
  date: String,
  time: String,
  speed: Number
});

// Im doing indexing
recordSchema.index(
  {
    phoneNumber: 1,
    date: 1,
    time: 1
  },
  {
    unique: true
  }
);

export default mongoose.model(
  "Record",
  recordSchema
);