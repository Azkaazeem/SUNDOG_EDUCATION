import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Course } from "@/models/Course";
import { Order } from "@/models/Order";
import { RANDOM_VIDEOS, SEED_COURSES } from "@/lib/seedData";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { courseSlug, customerName, customerEmail, paymentMethod } = body;

    if (!courseSlug || !customerName || !customerEmail) {
      return NextResponse.json(
        { error: "Please provide your name, email, and selected course." },
        { status: 400 }
      );
    }

    await connectToDatabase();

    let course = await Course.findOne({ slug: courseSlug }).lean();
    if (!course) {
      const count = await Course.countDocuments();
      if (count === 0) {
        await Course.insertMany(SEED_COURSES);
        course = await Course.findOne({ slug: courseSlug }).lean();
      }
    }

    if (!course) {
      return NextResponse.json({ error: "Course not found" }, { status: 404 });
    }

    const randomVideo =
      RANDOM_VIDEOS[Math.floor(Math.random() * RANDOM_VIDEOS.length)];

    const orderNumber = `SDG-${Math.random()
      .toString(36)
      .substring(2, 8)
      .toUpperCase()}`;

    const order = await Order.create({
      orderNumber,
      courseSlug: course.slug,
      courseTitle: course.title,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      amountPaid: course.price,
      paymentMethod: paymentMethod || "Credit Card",
      assignedVideo: randomVideo,
      status: "completed",
    });

    return NextResponse.json({ order }, { status: 201 });
  } catch (error) {
    console.error("POST /api/checkout error:", error);
    return NextResponse.json(
      { error: "Checkout failed. Please try again." },
      { status: 500 }
    );
  }
}
