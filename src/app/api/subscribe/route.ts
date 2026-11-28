import { NextRequest, NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongodb";
import { Subscriber } from "@/models/Subscriber";

export async function POST(req: NextRequest) {
  try {
    const { email } = await req.json();
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const existing = await Subscriber.findOne({
      email: email.trim().toLowerCase(),
    });
    if (!existing) {
      await Subscriber.create({ email: email.trim().toLowerCase() });
    }

    return NextResponse.json({
      message: "You're subscribed to Sundog Education updates!",
    });
  } catch (error) {
    console.error("POST /api/subscribe error:", error);
    return NextResponse.json(
      { error: "Subscription failed." },
      { status: 500 }
    );
  }
}
