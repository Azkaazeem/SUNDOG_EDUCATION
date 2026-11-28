"use client";

import React, { useEffect, useState, useCallback, useRef } from "react";
import gsap from "gsap";
import { Search, Clock, BookOpen, ArrowRight } from "lucide-react";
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

export default function ProgramsPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [courses, setCourses] = useState<CourseItem[]>(INITIAL_COURSES);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [checkoutCourse, setCheckoutCourse] = useState<CourseItem | null>(null);
  const [syllabusCourse, setSyllabusCourse] = useState<CourseItem | null>(null);
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const fetchCourses = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (searchQuery.trim()) params.set("q", searchQuery.trim());
      const res = await fetch(`/api/courses?${params.toString()}`);
      const data = await res.json();
      if (data.courses) setCourses(data.courses);
    } catch (err) {
      console.error("Failed to fetch courses", err);
    } finally {
      setLoading(false);
    }
  }, [searchQuery]);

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
  }, [fetchCourses]);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  useEffect(() => {
    if (loading || courses.length === 0) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".prog-card",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power3.out" }
      );
    }, pageRef);
    return () => ctx.revert();
  }, [loading, courses]);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F8F9FA] text-slate-900">
      <Navbar
        onOpenOrders={() => setDrawerOpen(true)}
        ordersCount={orders.length}
      />

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
              Full Course Catalog
            </p>
            <h1 className="mt-2 text-4xl font-extrabold">
              All Sundog Education Programs
            </h1>
            <p className="mt-2 max-w-xl text-sm text-slate-300">
              Enroll in any program to unlock lifetime access and jump straight
              into a featured video lesson.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search Python, Spark, Claude..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg bg-white py-2.5 pl-9 pr-4 text-xs text-slate-900 outline-none"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        {loading ? (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => {
              const imgUrl = COURSE_IMAGES[course.slug] || FALLBACK_IMG;
              return (
                <article
                  key={course._id}
                  className="prog-card group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl"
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

                    <p className="mt-2 line-clamp-2 text-xs text-slate-500 leading-relaxed">
                      {course.subtitle}
                    </p>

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
