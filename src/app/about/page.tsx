"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import {
  Award,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Globe,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Users,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".about-hero-anim",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power3.out" }
      );
    }, pageRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={pageRef} className="min-h-screen bg-[#F8F9FA] text-slate-900">
      <Navbar />

      {/* Page Hero */}
      <section className="relative bg-slate-950 text-white py-20 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage:
              "url('https://www.sundog-education.com/wp-content/uploads/2025/11/Frank-Kane-Banner-1.jpg')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 to-slate-950/60" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="about-hero-anim text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            About Sundog Education
          </p>
          <h1 className="about-hero-anim mt-3 text-4xl font-extrabold sm:text-5xl">
            Empowering 1M+ Engineers Worldwide
          </h1>
          <p className="about-hero-anim mt-4 max-w-2xl text-sm sm:text-base text-slate-300 leading-relaxed">
            Founded by former Amazon &amp; IMDb Senior Manager Frank Kane,
            Sundog Education bridges the gap between academic theory and
            real-world AI &amp; Big Data engineering.
          </p>
        </div>
      </section>

      {/* Founder Story */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-4">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-lg">
              <img
                src="https://www.sundog-education.com/wp-content/uploads/2026/09/FrankSessions.png"
                alt="Frank Kane"
                className="h-80 w-full object-cover"
              />
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <div className="text-sm font-extrabold text-slate-900">
                Frank Kane
              </div>
              <div className="text-xs font-semibold text-[#8B1E24]">
                Founder &amp; Lead Instructor • Ex-Amazon &amp; IMDb
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">
                17+ patents in distributed computing, data mining, and
                automated recommender systems.
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="text-xs font-bold tracking-[0.18em] text-[#8B1E24] uppercase">
              Our Story &amp; Mission
            </span>
            <h2 className="text-3xl font-extrabold text-slate-900">
              9+ Years at Amazon Building Production Recommender Systems
            </h2>
            <p className="text-sm text-slate-600 leading-relaxed">
              Before launching Sundog Education, Frank Kane spent nearly a
              decade at Amazon and IMDb managing teams responsible for the
              product recommendation engines and big data pipelines that serve
              hundreds of millions of customers every day.
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              We realized most online courses were either too academic or too
              shallow. Sundog Education was built to teach engineers how
              production ML, Generative AI, Apache Spark, and Cloud systems
              actually work — using clean, runnable code.
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              {[
                {
                  icon: ShieldCheck,
                  title: "17+ Patents Held",
                  desc: "Real innovations in ML & personalization.",
                },
                {
                  icon: Users,
                  title: "1,000,000+ Students",
                  desc: "Learners across 190+ countries.",
                },
                {
                  icon: BookOpen,
                  title: "Code-First Approach",
                  desc: "Every concept backed by working labs.",
                },
                {
                  icon: Award,
                  title: "4.9★ Avg Rating",
                  desc: "Consistently top-rated technical training.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-rose-50 text-[#8B1E24]">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900">
                      {item.title}
                    </h4>
                    <p className="mt-0.5 text-[11px] text-slate-500">
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Milestones Timeline */}
      <section className="bg-white py-20 border-y border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto">
            <p className="text-xs font-bold tracking-[0.18em] text-[#8B1E24] uppercase">
              Our Journey
            </p>
            <h2 className="mt-2 text-3xl font-extrabold text-slate-900">
              A Decade of Technical Excellence
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                year: "2003–2012",
                icon: Briefcase,
                title: "Amazon & IMDb",
                desc: "Led senior engineering teams building large-scale recommender systems.",
              },
              {
                year: "2015",
                icon: Lightbulb,
                title: "Sundog Founded",
                desc: "Launched flagship Python Data Science & Machine Learning curriculum.",
              },
              {
                year: "2020",
                icon: Globe,
                title: "500K+ Learners",
                desc: "Expanded into Apache Spark 3, Kafka, and AWS Cloud certifications.",
              },
              {
                year: "2026",
                icon: Sparkles,
                title: "AI Engineering Era",
                desc: "1M+ students, Claude Code, Agentic AI & The AI Engineering Guild.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-[#8B1E24] px-2.5 py-1 text-[10px] font-extrabold text-white">
                    {step.year}
                  </span>
                  <step.icon className="h-5 w-5 text-[#8B1E24]" />
                </div>
                <h3 className="mt-4 text-base font-extrabold text-slate-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Sundog + CTA */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#8B1E24] p-10 text-white shadow-xl sm:p-14">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-4">
              <h2 className="text-3xl font-extrabold">
                Ready to Build Real-World AI Systems?
              </h2>
              <p className="text-sm text-white/85 max-w-2xl">
                Explore our full catalog of hands-on courses and start watching
                immediately after enrollment.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Lifetime Access
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Downloadable Code
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Instant Video Stream
                </span>
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href="/programs"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-xs font-extrabold text-[#8B1E24] uppercase shadow-lg transition hover:bg-amber-50"
              >
                Explore All Programs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
