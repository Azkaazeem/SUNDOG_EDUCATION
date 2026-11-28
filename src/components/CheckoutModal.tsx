"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { X, Lock, CreditCard, CheckCircle2, Loader2, PlayCircle } from "lucide-react";

export interface CourseItem {
  _id: string;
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
}

interface CheckoutModalProps {
  course: CourseItem | null;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function CheckoutModal({
  course,
  onClose,
  onSuccess,
}: CheckoutModalProps) {
  const router = useRouter();
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Credit Card");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!course) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseSlug: course.slug,
          customerName,
          customerEmail,
          paymentMethod,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        setLoading(false);
        return;
      }

      if (onSuccess) onSuccess();
      router.push(`/watch/${data.order.orderNumber}`);
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200">
        <div className="flex items-center justify-between bg-[#8B1E24] px-5 py-3.5 text-white">
          <div className="flex items-center gap-2">
            <Lock className="h-4 w-4 text-amber-300" />
            <h3 className="text-sm font-extrabold tracking-wide uppercase">
              Complete Enrollment
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-white/80 hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
          <div className="rounded-xl border border-slate-200 bg-[#F8F9FA] p-3.5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="inline-block rounded bg-rose-50 px-2 py-0.5 text-[10px] font-bold uppercase text-[#8B1E24]">
                  {course.category}
                </span>
                <h4 className="mt-1 text-xs font-extrabold text-slate-900 leading-snug">
                  {course.title}
                </h4>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {course.duration} • {course.lessonsCount} lessons
                </p>
              </div>
              <div className="text-right shrink-0">
                <div className="text-lg font-extrabold text-slate-900">
                  ${course.price}
                </div>
                <div className="text-[11px] text-slate-400 line-through">
                  ${course.originalPrice}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Full Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Alex Johnson"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#8B1E24]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Email Address
              </label>
              <input
                type="email"
                required
                placeholder="alex@example.com"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs text-slate-900 outline-none focus:border-[#8B1E24]"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500 mb-1">
                Payment Method
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Credit Card", "PayPal", "Apple Pay"].map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`flex items-center justify-center gap-1 rounded-lg border py-2 text-[11px] font-bold transition cursor-pointer ${
                      paymentMethod === method
                        ? "border-[#8B1E24] bg-rose-50 text-[#8B1E24]"
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                  >
                    <CreditCard className="h-3 w-3" />
                    {method}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {error && (
            <div className="rounded-lg bg-rose-50 px-3 py-2 text-[11px] font-semibold text-rose-700">
              {error}
            </div>
          )}

          <div className="rounded-lg bg-slate-100 px-3 py-2 flex items-center gap-2 text-[11px] text-slate-600">
            <PlayCircle className="h-3.5 w-3.5 text-[#8B1E24] shrink-0" />
            <span>Instant access to your course video stream after checkout.</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#8B1E24] py-3 text-xs font-extrabold tracking-wide text-white uppercase shadow-md transition hover:bg-[#70161b] disabled:opacity-60 cursor-pointer"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <CheckCircle2 className="h-3.5 w-3.5" />
                Complete Purchase — ${course.price}
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
