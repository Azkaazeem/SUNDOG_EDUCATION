import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Course } from "@/models/Course";
import { SEED_COURSES } from "@/lib/seedData";

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const query = (message || "").trim();

    if (!query) {
      return NextResponse.json({
        reply: "Please type a question about Sundog Education courses, Frank Kane, or certifications!",
      });
    }

    let courses = SEED_COURSES;
    try {
      await connectToDatabase();
      const dbCourses = await Course.find({}).lean();
      if (dbCourses && dbCourses.length > 0) {
        courses = dbCourses as typeof SEED_COURSES;
      }
    } catch {
      // Fallback to SEED_COURSES seamlessly
    }

    const q = query.toLowerCase();

    // Greetings
    if (/^(hi|hello|hey|salam|assalam|yo|hola)\b/.test(q)) {
      return NextResponse.json({
        reply:
          "Hi there! Welcome to Sundog Education. I can help you pick the right AI, Machine Learning, Big Data, or AWS course by Frank Kane. What topic are you interested in?",
      });
    }

    // About Frank Kane / Instructor
    if (q.includes("frank") || q.includes("instructor") || q.includes("teacher") || q.includes("about")) {
      return NextResponse.json({
        reply:
          "Frank Kane is the founder of Sundog Education and a former Senior Manager at Amazon & IMDb (9+ years), holding 17+ patents. He has taught over 1,000,000 students worldwide in AI, Machine Learning, and Big Data!",
      });
    }

    // Udemy / Pricing / How to buy
    if (q.includes("udemy") || q.includes("price") || q.includes("cost") || q.includes("buy") || q.includes("enroll")) {
      return NextResponse.json({
        reply:
          "Courses range from $24 to $39 with lifetime access! You can click 'Buy Now' on any course to enroll right here (and immediately unlock a course video stream), or click 'Udemy ↗' to view that exact course on Udemy.",
      });
    }

    // Specific course matching
    const matched = courses.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.subtitle.toLowerCase().includes(q) ||
        (q.includes("python") && c.title.toLowerCase().includes("python")) ||
        (q.includes("ml") && c.title.toLowerCase().includes("machine learning")) ||
        (q.includes("claude") && c.title.toLowerCase().includes("claude")) ||
        (q.includes("aws") && c.title.toLowerCase().includes("aws")) ||
        (q.includes("spark") && c.title.toLowerCase().includes("spark")) ||
        (q.includes("system") && c.title.toLowerCase().includes("system design")) ||
        (q.includes("recommend") && c.title.toLowerCase().includes("recommender"))
    );

    if (matched.length > 0) {
      const top = matched[0];
      return NextResponse.json({
        reply: `I recommend "${top.title}" ($${top.price} • ${top.duration} • ${top.rating}★). ${top.subtitle} Head to the Programs page to view its syllabus, buy now, or open it on Udemy!`,
      });
    }

    // Guild / Tracks
    if (q.includes("guild") || q.includes("track") || q.includes("roadmap") || q.includes("career")) {
      return NextResponse.json({
        reply:
          "Check out our Skill Tracks page for career roadmaps in Python & ML, Generative AI, Big Data Spark, AWS Cloud AI, and System Design — plus The AI Engineering Guild for monthly build challenges!",
      });
    }

    // General catalog overview
    return NextResponse.json({
      reply: `We offer ${courses.length} flagship hands-on programs including Machine Learning with Python, Claude Code, AWS AI Practitioner, Apache Spark 3, System Design, and Recommender Systems. Ask me about any of these topics!`,
    });
  } catch (error) {
    console.error("POST /api/assistant error:", error);
    return NextResponse.json({
      reply:
        "I'm here to help with Sundog Education! Ask me about our Python ML, Claude Code, AWS, Spark, or System Design courses.",
    });
  }
}
