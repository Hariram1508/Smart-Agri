import mongoose from "mongoose";

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["crop_recommendation", "disease_detection"],
      required: true,
    },
    // For crop recommendation
    inputData: {
      type: mongoose.Schema.Types.Mixed,
    },
    // The AI result, stored as-is (crop list or disease info)
    result: {
      type: mongoose.Schema.Types.Mixed,
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("History", historySchema);
