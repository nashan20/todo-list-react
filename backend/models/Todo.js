import mongoose from "mongoose";

const todoSchema = new mongoose.Schema({
  text: {
    type: String,
    required: true
  },
  isComplete: {
    type: Boolean,
    default: false
  },
  priority: {
    type: String,
    default: "medium"
  },
  time: String,
  userId: String
}, { timestamps: true });

export default mongoose.model("Todo", todoSchema);