"use client";

import React from "react";
import { X, Check, Clock, BookOpen, Star, Users } from "lucide-react";
import type { CourseItem } from "./CheckoutModal";

interface SyllabusModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onBuy: (course: CourseItem) => void;
}

export default function SyllabusModal({
  course,
  onClose,
  onBuy,
}: SyllabusModalProps) {
  if (!course) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        {/* Clean Maroon Header matching website theme */}
        <div className="relative bg-[#8B1E24] px-5 py-4 text-white">
          <button
            onClick={onClose}
            className="absolute right-3.5 top-3.5 rounded-lg bg-white/15 p-1 text-white/90 hover:bg-white/25 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
          <span className="inline-block rounded bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider">
            {course.category} • {course.level}
          </span>
          <h3 className="mt-2 pr-8 text-lg font-extrabold leading-snug">
            {course.title}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-4 text-[11px] font-medium text-white/90">
            <span className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              {course.rating}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" />
              {course.studentsCount.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="h-3.5 w-3.5" />
              {course.lessonsCount} lessons
            </span>
          </div>
        </div>

        <div className="p-5 space-y-4">
          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              What You’ll Learn
            </h4>
            <div className="mt-2 grid gap-2 sm:grid-cols-2">
              {course.highlights.slice(0, 4).map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 rounded-lg bg-[#F8F9FA] px-2.5 py-2 text-[11px] text-slate-700"
                >
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#8B1E24]" />
                  <span className="line-clamp-2">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Course Curriculum
            </h4>
            <div className="mt-2 divide-y divide-slate-100 rounded-xl border border-slate-200">
              {course.curriculum.slice(0, 4).map((mod, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between px-3.5 py-2 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-rose-50 text-[10px] font-extrabold text-[#8B1E24]">
                      {idx + 1}
                    </span>
                    <span className="font-semibold text-slate-800">
                      {mod.title}
                    </span>
                  </div>
                  <span className="text-[11px] font-medium text-slate-500">
                    {mod.duration}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-slate-100 pt-3.5">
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
                className="rounded-lg border border-slate-200 px-3 py-2 text-[11px] font-bold text-slate-700 transition hover:bg-slate-50"
              >
                Udemy ↗
              </a>
              <button
                onClick={() => {
                  onClose();
                  onBuy(course);
                }}
                className="rounded-lg bg-[#8B1E24] px-4 py-2 text-xs font-extrabold text-white transition hover:bg-[#70161b] cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
