import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Course } from "@/models/Course";
import { SEED_COURSES } from "@/lib/seedData";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const category = searchParams.get("category");
  const q = searchParams.get("q");

  try {
    await connectToDatabase();

    const count = await Course.countDocuments();
    if (count === 0) {
      await Course.insertMany(SEED_COURSES);
    }

    const filter: Record<string, unknown> = {};
    if (category && category !== "All") {
      filter.category = category;
    }
    if (q && q.trim()) {
      const regex = new RegExp(q.trim(), "i");
      filter.$or = [{ title: regex }, { subtitle: regex }, { category: regex }];
    }

    const rawCourses = await Course.find(filter).sort({ studentsCount: -1 }).lean();
    const seedMap = new Map(SEED_COURSES.map((s) => [s.slug, s.udemyUrl]));
    const courses = rawCourses.map((c) => ({
      ...c,
      udemyUrl: seedMap.get(c.slug) || c.udemyUrl,
    }));
    return NextResponse.json({ courses });
  } catch (error) {
    console.error("GET /api/courses fallback:", error);
    // Graceful fallback so UI never hangs on blank loading cards
    let fallback = SEED_COURSES.map((c, i) => ({ ...c, _id: `seed-${i}` }));
    if (category && category !== "All") {
      fallback = fallback.filter((c) => c.category === category);
    }
    if (q && q.trim()) {
      const term = q.trim().toLowerCase();
      fallback = fallback.filter(
        (c) =>
          c.title.toLowerCase().includes(term) ||
          c.subtitle.toLowerCase().includes(term) ||
          c.category.toLowerCase().includes(term)
      );
    }
    return NextResponse.json({ courses: fallback, fallback: true });
  }
}
