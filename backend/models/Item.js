import mongoose from "mongoose";

const itemSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    price: { type: Number, required: true },
    location: { type: String, required: true },
    category: {
      type: String,
      enum: ["Electronics", "Fashion", "Books", "Gaming", "Furniture", "Sports", "Others"],
      default: "Others",
    },
    condition: {
      type: String,
      enum: ["Like New", "Good", "Fair", "Poor"],
      default: "Good",
    },
    description: { type: String, required: true },
    images: [{ type: String }],
    seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    views: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

export default mongoose.model("Item", itemSchema);
