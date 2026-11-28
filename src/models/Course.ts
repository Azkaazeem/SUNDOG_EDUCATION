import mongoose, { Schema, Document, Model } from "mongoose";

export interface ICourse extends Document {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  level: string;
  price: number;
  originalPrice: number;
  rating: number;
  studentsCount: number;
  duration: string;
  lessonsCount: number;
  instructor: string;
  badge?: string;
  highlights: string[];
  curriculum: { title: string; duration: string }[];
  thumbnailGradient: string;
  udemyUrl?: string;
  createdAt: Date;
}

const CourseSchema = new Schema<ICourse>(
  {
    slug: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    subtitle: { type: String, required: true },
    category: { type: String, required: true },
    level: { type: String, required: true },
    price: { type: Number, required: true },
    originalPrice: { type: Number, required: true },
    rating: { type: Number, default: 4.8 },
    studentsCount: { type: Number, default: 12000 },
    duration: { type: String, required: true },
    lessonsCount: { type: Number, required: true },
    instructor: { type: String, default: "Frank Kane" },
    badge: { type: String },
    highlights: [{ type: String }],
    curriculum: [
      {
        title: { type: String, required: true },
        duration: { type: String, required: true },
      },
    ],
    thumbnailGradient: { type: String, required: true },
    udemyUrl: { type: String },
  },
  { timestamps: true }
);

export const Course: Model<ICourse> =
  mongoose.models.Course || mongoose.model<ICourse>("Course", CourseSchema);
