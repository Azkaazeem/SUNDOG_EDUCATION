"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Star,
  Users,
  Clock,
  ArrowRight,
  Award,
  BookOpen,
  Cpu,
  Globe,
  ShieldCheck,
  Sparkles,
  Play,
  Megaphone,
  Quote,
  CheckCircle2,
  Layers,
  Terminal,
  Database,
  Cloud,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CheckoutModal, { CourseItem } from "@/components/CheckoutModal";
import SyllabusModal from "@/components/SyllabusModal";
import OrdersDrawer, { OrderRecord } from "@/components/OrdersDrawer";
import { SEED_COURSES } from "@/lib/seedData";

const INITIAL_COURSES: CourseItem[] = SEED_COURSES.map((c, idx) => ({
  ...c,
  _id: `seed-${idx}`,
}));

const COURSE_IMAGES: Record<string, string> = {
  "machine-learning-data-science-ai-python":
    "https://img-c.udemycdn.com/course/480x270/7321529_6b28.jpg",
  "claude-code-building-faster-with-ai":
    "https://img-c.udemycdn.com/course/480x270/7437671_6055.jpg",
  "aws-certified-ai-practitioner-aif-c01":
    "https://img-c.udemycdn.com/course/480x270/7108671_934d.jpg",
  "apache-spark-3-scala-big-data":
    "https://img-c.udemycdn.com/course/480x270/7280711_3e05.jpg",
  "mastering-system-design-interview":
    "https://img-c.udemycdn.com/course/480x270/7257705_4375_2.jpg",
  "building-recommender-systems-ml-ai":
    "https://img-c.udemycdn.com/course/480x270/7257725_5212.jpg",
};

const FALLBACK_IMG =
  "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80";

const SKILL_TRACKS = [
  {
    title: "Python & ML",
    img: "https://img-c.udemycdn.com/course/480x270/7321529_6b28.jpg",
    icon: Terminal,
  },
  {
    title: "Generative AI",
    img: "https://img-c.udemycdn.com/course/480x270/7437671_6055.jpg",
    icon: Sparkles,
  },
  {
    title: "Big Data Spark",
    img: "https://img-c.udemycdn.com/course/480x270/7280711_3e05.jpg",
    icon: Database,
  },
  {
    title: "AWS Cloud AI",
    img: "https://img-c.udemycdn.com/course/480x270/7108671_934d.jpg",
    icon: Cloud,
  },
  {
    title: "System Design",
    img: "https://img-c.udemycdn.com/course/480x270/7257705_4375_2.jpg",
    icon: Layers,
  },
  {
    title: "AI Guild",
    img: "https://www.sundog-education.com/wp-content/uploads/2023/05/Megabundle2-1024x576.png",
    icon: Users,
  },
];

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  decimals?: number;
}

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
}: AnimatedCounterProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = spanRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            const obj = { val: 0 };
            gsap.to(obj, {
              val: target,
              duration: 1.1,
              ease: "power2.out",
              onUpdate: () => {
                if (!el) return;
                const formatted =
                  decimals > 0
                    ? obj.val.toFixed(decimals)
                    : Math.round(obj.val).toString();
                el.textContent = `${formatted}${suffix}`;
              },
            });
          }
        });
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, suffix, decimals]);

  return (
    <span ref={spanRef}>
      {decimals > 0 ? target.toFixed(decimals) : target}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const pageRef = useRef<HTMLDivElement>(null);

  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [loading, setLoading] = useState(false);
  const [checkoutCourse, setCheckoutCourse] = useState<CourseItem | null>(null);
  const [syllabusCourse, setSyllabusCourse] = useState<CourseItem | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Quick Enquiry / Instant Enroll Form in Hero
  const [enquiryName, setEnquiryName] = useState("");
  const [enquiryEmail, setEnquiryEmail] = useState("");
  const [enquiryCourse, setEnquiryCourse] = useState("");
  const [enquiryStatus, setEnquiryStatus] = useState("");

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/courses");
      const data = await res.json();
      if (data.courses) {
        setCourses(data.courses);
        setEnquiryCourse((prev) => prev || data.courses[0]?.slug || "");
      }
    } catch (err) {
      console.error("Failed to fetch courses", err);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchOrders = useCallback(async () => {
    try {
      const res = await fetch("/api/orders");
      const data = await res.json();
      if (data.orders) setOrders(data.orders);
    } catch (err) {
      console.error("Failed to fetch orders", err);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
    fetchOrders();
  }, [fetchCourses, fetchOrders]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-bg",
        { scale: 1.08 },
        { scale: 1, duration: 1.8, ease: "power2.out" }
      );

      gsap.fromTo(
        ".hero-stagger",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.fromTo(
        ".hero-card",
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.8,
          delay: 0.2,
          ease: "power3.out",
          clearProps: "transform",
        }
      );

      gsap.to(".hero-card-float", {
        y: -7,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      gsap.fromTo(
        ".feature-strip-item",
        { y: 18, opacity: 0, scale: 0.94 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          delay: 0.35,
          ease: "back.out(1.4)",
          clearProps: "transform",
        }
      );
    }, pageRef);

    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            gsap.fromTo(
              entry.target,
              { y: 26, opacity: 0 },
              {
                y: 0,
                opacity: 1,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => observer.observe(el));

    return () => {
      ctx.revert();
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    if (loading || courses.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".course-card-anim",
        { y: 24, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform",
        }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [loading, courses]);

  const handleQuickEnquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryStatus("");
    const target = courses.find((c) => c.slug === enquiryCourse) || courses[0];
    if (!target) return;

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: enquiryEmail }),
      });
      if (res.ok) {
        setEnquiryStatus("Saved! Opening checkout...");
        setTimeout(() => {
          setCheckoutCourse(target);
          setEnquiryStatus("");
        }, 400);
      }
    } catch {
      setCheckoutCourse(target);
    }
  };

  // Show only top 3 featured courses on Home
  const featuredCourses = courses.slice(0, 3);

  return (
    <div
      ref={pageRef}
      className="min-h-screen bg-[#F8F9FA] text-slate-900 overflow-x-hidden"
    >
      <Navbar
        onOpenOrders={() => setDrawerOpen(true)}
        ordersCount={orders.length}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div
          className="hero-bg absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://www.sundog-education.com/wp-content/uploads/2025/11/Frank-Kane-Banner-1.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/50" />

        <div className="relative mx-auto max-w-7xl px-4 pt-14 pb-24 sm:px-6 lg:px-8 lg:pt-20 lg:pb-28">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <p className="hero-stagger text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
                Sundog Education • With Frank Kane
              </p>
              <h1 className="hero-stagger text-5xl font-extrabold tracking-tight text-white sm:text-6xl leading-[1.08]">
                Learn. Build.
                <br />
                <span className="text-amber-400">Succeed.</span>
              </h1>
              <p className="hero-stagger max-w-lg text-base text-slate-200 leading-relaxed">
                Practical AI, Machine Learning, and Big Data courses taught by
                former Amazon &amp; IMDb Senior Manager Frank Kane.
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-4 pt-1">
                <Link
                  href="/programs"
                  className="rounded-lg bg-[#8B1E24] px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase shadow-lg transition-all duration-300 hover:bg-[#a6262d] hover:-translate-y-0.5"
                >
                  Explore Programs
                </Link>
                <Link
                  href="/about"
                  className="rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-xs font-bold tracking-wider text-white uppercase backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
                >
                  About Us
                </Link>
              </div>
            </div>

            {/* Floating Quick Enroll Card */}
            <div className="hero-card lg:col-span-5 flex lg:justify-end">
              <div className="hero-card-float w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200/80 text-slate-900">
                <div className="bg-[#8B1E24] px-6 py-4 text-white">
                  <h2 className="text-sm font-extrabold tracking-wide uppercase">
                    Quick Enroll
                  </h2>
                  <p className="text-[11px] text-white/80 mt-0.5">
                    Start learning with instant video access
                  </p>
                </div>
                <form onSubmit={handleQuickEnquiry} className="p-6 space-y-3.5">
                  <input
                    type="text"
                    required
                    placeholder="Your Full Name"
                    value={enquiryName}
                    onChange={(e) => setEnquiryName(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[#8B1E24]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={enquiryEmail}
                    onChange={(e) => setEnquiryEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-xs text-slate-800 outline-none focus:border-[#8B1E24]"
                  />
                  <select
                    value={enquiryCourse}
                    onChange={(e) => setEnquiryCourse(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs text-slate-700 outline-none focus:border-[#8B1E24]"
                  >
                    {courses.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.title} (${c.price})
                      </option>
                    ))}
                  </select>
                  {enquiryStatus && (
                    <p className="text-[11px] font-semibold text-emerald-600">
                      {enquiryStatus}
                    </p>
                  )}
                  <button
                    type="submit"
                    className="w-full rounded-lg bg-[#8B1E24] py-3 text-xs font-bold tracking-wider text-white uppercase transition hover:bg-[#70161b]"
                  >
                    Proceed to Checkout
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Overlapping 5-Feature Strip (Half on Hero, Half on Page) */}
      <div className="relative z-10 mx-auto -mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xl sm:grid-cols-5">
          {[
            { icon: BookOpen, label: "Hands-On Labs" },
            { icon: Award, label: "Ex-Amazon Faculty" },
            { icon: Globe, label: "1M+ Global Learners" },
            { icon: ShieldCheck, label: "Lifetime Access" },
            { icon: Cpu, label: "Modern AI Stack" },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`feature-strip-item flex flex-col items-center text-center gap-2 group ${
                idx === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rose-50 text-[#8B1E24] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                <item.icon className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-slate-700">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Brief About Preview -> Links to /about */}
      <section className="reveal-on-scroll mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200 bg-white">
              <img
                src="https://www.sundog-education.com/wp-content/uploads/2026/09/FrankSessions.png"
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMG;
                }}
                alt="Frank Kane Live Sessions"
                className="h-72 w-full object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold tracking-[0.18em] text-[#8B1E24] uppercase">
              Welcome to Sundog Education
            </p>
            <h2 className="text-3xl font-extrabold text-slate-900">
              A Place Where Every Engineer Can Shine
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed max-w-2xl">
              Learn directly from real-world Amazon &amp; IMDb production
              patterns with practical, code-first courses.
            </p>

            <div className="grid grid-cols-3 gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              {[
                { target: 1, suffix: "M+", label: "Students" },
                { target: 4.9, suffix: "★", decimals: 1, label: "Rating" },
                { target: 100, suffix: "%", label: "Hands-On" },
              ].map((stat, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="h-8 w-1 rounded-full bg-[#8B1E24]" />
                  <div>
                    <div className="text-lg font-extrabold text-slate-900 tabular-nums">
                      <AnimatedCounter
                        target={stat.target}
                        suffix={stat.suffix}
                        decimals={stat.decimals || 0}
                      />
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {stat.label}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-lg border border-[#8B1E24] px-5 py-2.5 text-xs font-bold text-[#8B1E24] uppercase transition hover:bg-[#8B1E24] hover:text-white"
            >
              Read Full Story
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Programs Preview (Top 3) -> Links to /programs */}
      <section className="bg-white py-20 border-y border-slate-200/80">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold tracking-[0.18em] text-[#8B1E24] uppercase">
                Featured Programs
              </p>
              <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
                Top Rated Courses
              </h2>
            </div>

            <Link
              href="/programs"
              className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B1E24] uppercase hover:underline"
            >
              View All Programs
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          {loading ? (
            <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-slate-50"
                />
              ))}
            </div>
          ) : (
            <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {featuredCourses.map((course) => {
                const imgUrl = COURSE_IMAGES[course.slug] || FALLBACK_IMG;
                return (
                  <article
                    key={course._id}
                    className="course-card-anim group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
                  >
                      <div className="relative h-44 overflow-hidden bg-slate-900">
                        <img
                          src={imgUrl}
                          referrerPolicy="no-referrer"
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMG;
                          }}
                          alt={course.title}
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                        />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                      <div className="absolute top-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#8B1E24] text-white shadow">
                        <BookOpen className="h-4 w-4" />
                      </div>
                      {course.badge && (
                        <span className="absolute top-3 right-3 rounded-md bg-white/95 px-2.5 py-1 text-[10px] font-extrabold text-[#8B1E24] uppercase shadow-sm">
                          {course.badge}
                        </span>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500">
                        <span className="text-[#8B1E24] uppercase">
                          {course.category}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {course.duration}
                        </span>
                      </div>

                      <h3 className="mt-2 text-base font-extrabold leading-snug text-slate-900 group-hover:text-[#8B1E24] transition-colors">
                        {course.title}
                      </h3>

                      <div className="mt-auto pt-5 flex items-center justify-between border-t border-slate-100">
                        <div>
                          <span className="text-xl font-extrabold text-slate-900">
                            ${course.price}
                          </span>
                          <span className="ml-1.5 text-xs text-slate-400 line-through">
                            ${course.originalPrice}
                          </span>
                        </div>

                        <div className="flex items-center gap-2">
                          <a
                            href={
                              course.udemyUrl ||
                              "https://www.udemy.com/course/data-science-and-machine-learning-with-python-hands-on/"
                            }
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-bold text-slate-700 transition hover:border-[#8B1E24] hover:text-[#8B1E24]"
                          >
                            Udemy ↗
                          </a>
                          <button
                            onClick={() => setSyllabusCourse(course)}
                            className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-600 transition hover:bg-slate-50"
                          >
                            Syllabus
                          </button>
                          <button
                            onClick={() => setCheckoutCourse(course)}
                            className="inline-flex items-center gap-1 rounded-lg bg-[#8B1E24] px-3.5 py-2 text-[11px] font-bold text-white transition hover:bg-[#70161b]"
                          >
                            Buy Now
                            <ArrowRight className="h-3 w-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Full-Width Maroon Stats Banner */}
      <section className="bg-[#8B1E24] py-12 text-white">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 text-center sm:grid-cols-5">
            {[
              { target: 1, suffix: "M+", label: "Global Students" },
              { target: 15, suffix: "+", label: "Pro Courses" },
              { target: 120, suffix: "+", label: "Video Hours" },
              { target: 4.9, suffix: "★", decimals: 1, label: "Average Rating" },
              { target: 100, suffix: "%", label: "Hands-On Labs" },
            ].map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="text-3xl font-extrabold tabular-nums">
                  <AnimatedCounter
                    target={item.target}
                    suffix={item.suffix}
                    decimals={item.decimals || 0}
                  />
                </div>
                <div className="text-xs text-white/80 font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Tracks Preview -> Links to /tracks */}
      <section className="reveal-on-scroll mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.18em] text-[#8B1E24] uppercase">
              Beyond Classrooms
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              Skill Development Tracks
            </h2>
          </div>
          <Link
            href="/tracks"
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B1E24] uppercase hover:underline"
          >
            Explore All Tracks
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-10 flex gap-4 overflow-x-auto snap-x snap-mandatory pb-3 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] lg:grid lg:grid-cols-6 lg:gap-5 lg:overflow-visible lg:pb-0">
          {SKILL_TRACKS.map((track, idx) => (
            <Link
              key={idx}
              href="/tracks"
              className="snap-start shrink-0 w-[64%] sm:w-[40%] lg:w-auto group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-28 overflow-hidden bg-slate-900">
                <img
                  src={track.img}
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMG;
                  }}
                  alt={track.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute bottom-2 left-2 flex h-7 w-7 items-center justify-center rounded-lg bg-[#8B1E24] text-white shadow">
                  <track.icon className="h-3.5 w-3.5" />
                </div>
              </div>
              <div className="p-3 text-center">
                <span className="text-xs font-bold text-slate-800 group-hover:text-[#8B1E24] transition-colors">
                  {track.title}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3-Column Bottom Spotlight */}
      <section className="reveal-on-scroll mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-[#8B1E24] uppercase">
                What Students Say
              </p>
              <Quote className="mt-4 h-7 w-7 text-rose-200" />
              <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                “Frank’s Machine Learning &amp; Spark courses helped me land my
                Data Engineer role. Clear code examples and zero fluff.”
              </p>
            </div>
            <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#8B1E24] text-xs font-bold text-white">
                PS
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900">
                  Priya Sharma
                </div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  5.0 • ML Engineer
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-xs font-bold tracking-wider text-[#8B1E24] uppercase">
                Latest Announcements
              </p>
              <Megaphone className="h-5 w-5 text-[#8B1E24]" />
            </div>
            <div className="mt-5 space-y-4">
              {[
                {
                  date: "NEW",
                  title: "Claude Code & MCP Course Live",
                  sub: "Build full-stack AI apps faster",
                },
                {
                  date: "LIVE",
                  title: "The AI Engineering Guild",
                  sub: "Monthly build challenges & reviews",
                },
                {
                  date: "2026",
                  title: "AWS AI Practitioner (AIF-C01)",
                  sub: "Updated Bedrock & SageMaker labs",
                },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <span className="rounded-lg bg-rose-50 px-2.5 py-1.5 text-[10px] font-extrabold text-[#8B1E24]">
                    {item.date}
                  </span>
                  <div>
                    <div className="text-xs font-bold text-slate-900">
                      {item.title}
                    </div>
                    <div className="text-[11px] text-slate-500">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#8B1E24] p-7 text-white shadow-md flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold tracking-wider text-amber-300 uppercase">
                Start Learning Today
              </p>
              <h3 className="mt-2 text-2xl font-extrabold leading-snug">
                Learn Directly With Frank Kane
              </h3>
              <p className="mt-3 text-xs text-white/85 leading-relaxed">
                Buy any course and jump straight into your video lesson.
              </p>
              <div className="mt-4 space-y-1.5 text-xs text-white/90">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
                  Instant Video Access
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="h-3.5 w-3.5 text-amber-300" />
                  Saved in MongoDB Atlas
                </div>
              </div>
            </div>
            <Link
              href="/programs"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-xs font-extrabold text-[#8B1E24] uppercase transition hover:bg-amber-50"
            >
              <Play className="h-3.5 w-3.5" />
              Browse All Courses
            </Link>
          </div>
        </div>
      </section>

      <Footer />

      <CheckoutModal
        course={checkoutCourse}
        onClose={() => setCheckoutCourse(null)}
        onSuccess={fetchOrders}
      />
      <SyllabusModal
        course={syllabusCourse}
        onClose={() => setSyllabusCourse(null)}
        onBuy={(c) => setCheckoutCourse(c)}
      />
      <OrdersDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        orders={orders}
      />
    </div>
  );
}
