"use client";

import React from "react";
import Link from "next/link";
import {
  Terminal,
  Sparkles,
  Database,
  Cloud,
  Layers,
  Users,
  CheckCircle2,
  ArrowRight,
  Award,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const TRACKS = [
  {
    title: "Python & Machine Learning Engineer",
    img: "https://img-c.udemycdn.com/course/480x270/7321529_6b28.jpg",
    icon: Terminal,
    desc: "Master Python, scikit-learn, XGBoost, and recommender systems from scratch.",
    skills: ["Python & Pandas", "Supervised ML", "Deep Learning", "Recommenders"],
  },
  {
    title: "Generative AI & Agentic Coding",
    img: "https://img-c.udemycdn.com/course/480x270/7437671_6055.jpg",
    icon: Sparkles,
    desc: "Build full-stack AI apps using Claude Code, MCP servers, and LLM orchestration.",
    skills: ["Claude Code CLI", "MCP Servers", "Subagents", "Production Apps"],
  },
  {
    title: "Big Data & Distributed Spark",
    img: "https://img-c.udemycdn.com/course/480x270/7280711_3e05.jpg",
    icon: Database,
    desc: "Process terabytes of data with Apache Spark 3, Scala, and Structured Streaming.",
    skills: ["Apache Spark 3", "Scala & SQL", "Kafka Streams", "AWS EMR"],
  },
  {
    title: "AWS Cloud & AI Certifications",
    img: "https://img-c.udemycdn.com/course/480x270/7108671_934d.jpg",
    icon: Cloud,
    desc: "Pass AWS Certified AI Practitioner (AIF-C01) with hands-on Bedrock & SageMaker labs.",
    skills: ["Amazon Bedrock", "SageMaker", "Responsible AI", "Mock Exams"],
  },
  {
    title: "Senior System Design",
    img: "https://img-c.udemycdn.com/course/480x270/7257705_4375_2.jpg",
    icon: Layers,
    desc: "Ace senior big-tech architecture interviews with real hiring-manager blueprints.",
    skills: ["Load Balancing", "Sharding", "Caching", "Mock Critiques"],
  },
  {
    title: "The AI Engineering Guild",
    img: "https://www.sundog-education.com/wp-content/uploads/2023/05/Megabundle2-1024x576.png",
    icon: Users,
    desc: "Monthly hands-on AI build challenges, peer code reviews, and live office hours.",
    skills: ["Build Challenges", "Live Q&A", "Code Reviews", "Portfolio"],
  },
];

export default function TracksPage() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900">
      <Navbar />

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            Career Roadmaps
          </p>
          <h1 className="mt-2 text-4xl font-extrabold">
            Skill Tracks &amp; AI Engineering Guild
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            Structured learning paths designed to take you from fundamentals to
            production-ready AI and Big Data engineering.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {TRACKS.map((track, idx) => (
            <div
              key={idx}
              className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className="relative h-44 overflow-hidden bg-slate-900">
                <img
                  src={track.img}
                  referrerPolicy="no-referrer"
                  alt={track.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 flex h-9 w-9 items-center justify-center rounded-lg bg-[#8B1E24] text-white shadow">
                  <track.icon className="h-4 w-4" />
                </div>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h2 className="text-lg font-extrabold text-slate-900">
                  {track.title}
                </h2>
                <p className="mt-2 text-xs text-slate-600 leading-relaxed">
                  {track.desc}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {track.skills.map((s, i) => (
                    <span
                      key={i}
                      className="rounded-md bg-rose-50 px-2.5 py-1 text-[10px] font-bold text-[#8B1E24]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
                <div className="mt-auto pt-5">
                  <Link
                    href="/programs"
                    className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#8B1E24] hover:underline"
                  >
                    View Track Courses
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* AI Guild Banner */}
        <div className="mt-16 rounded-3xl bg-[#8B1E24] p-10 text-white shadow-xl">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 uppercase">
                <Award className="h-4 w-4" />
                Monthly Mentorship
              </div>
              <h3 className="text-2xl font-extrabold">
                Join The AI Engineering Guild
              </h3>
              <p className="text-xs sm:text-sm text-white/85">
                Build real AI projects every month with live feedback and peer
                code reviews.
              </p>
              <div className="flex flex-wrap gap-4 pt-2 text-xs">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Monthly Challenges
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-amber-300" />
                  Live Office Hours
                </span>
              </div>
            </div>
            <Link
              href="/programs"
              className="inline-flex items-center gap-2 self-start rounded-xl bg-white px-6 py-3.5 text-xs font-extrabold text-[#8B1E24] uppercase shadow-lg hover:bg-amber-50 lg:self-center"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
