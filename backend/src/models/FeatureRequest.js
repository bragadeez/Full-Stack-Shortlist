import mongoose from "mongoose";

const featureRequestSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      unique: true, // DB-level protection
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

export default mongoose.model("FeatureRequest", featureRequestSchema);
