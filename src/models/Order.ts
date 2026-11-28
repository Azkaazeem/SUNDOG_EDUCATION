import mongoose, { Schema, Document, Model } from "mongoose";

export interface IOrder extends Document {
  orderNumber: string;
  courseSlug: string;
  courseTitle: string;
  customerName: string;
  customerEmail: string;
  amountPaid: number;
  paymentMethod: string;
  assignedVideo: {
    id: string;
    title: string;
    topic: string;
    youtubeId: string;
    duration: string;
    description: string;
  };
  status: "completed" | "pending";
  createdAt: Date;
}

const OrderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    courseSlug: { type: String, required: true },
    courseTitle: { type: String, required: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true },
    amountPaid: { type: Number, required: true },
    paymentMethod: { type: String, default: "Card" },
    assignedVideo: {
      id: { type: String, required: true },
      title: { type: String, required: true },
      topic: { type: String, required: true },
      youtubeId: { type: String, required: true },
      duration: { type: String, required: true },
      description: { type: String, required: true },
    },
    status: { type: String, enum: ["completed", "pending"], default: "completed" },
  },
  { timestamps: true }
);

export const Order: Model<IOrder> =
  mongoose.models.Order || mongoose.model<IOrder>("Order", OrderSchema);
