"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, Phone, Mail } from "lucide-react";

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterMsg, setNewsletterMsg] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: newsletterEmail }),
      });
      const data = await res.json();
      setNewsletterMsg(data.message || data.error);
      if (res.ok) setNewsletterEmail("");
    } catch {
      setNewsletterMsg("Could not subscribe right now.");
    }
  };

  return (
    <footer className="bg-[#6D1419] text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <img
              src="https://www.sundog-education.com/wp-content/uploads/2018/09/cropped-SundogSq-192x192.png"
              alt="Sundog Education"
              className="h-10 w-10 rounded-lg bg-white p-1"
            />
            <div className="text-base font-extrabold uppercase tracking-wide">
              Sundog Education
            </div>
            <p className="text-xs text-white/75 leading-relaxed">
              Mastering AI, Machine Learning, and Big Data Systems with
              practical, hands-on training.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">
              Modules
            </h4>
            <ul className="mt-4 space-y-2 text-xs text-white/80">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/programs" className="hover:text-white transition">
                  All Programs
                </Link>
              </li>
              <li>
                <Link href="/tracks" className="hover:text-white transition">
                  Skill Tracks &amp; AI Guild
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">
              Official Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-white/80">
              <li className="flex items-center gap-2">
                <MapPin className="h-3.5 w-3.5 text-amber-300" />
                Orlando, FL, USA
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 text-amber-300" />
                support@sundog-education.com
              </li>
              <li className="flex flex-wrap gap-3 pt-1">
                <a
                  href="https://www.youtube.com/c/SundogEducation"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  YouTube
                </a>
                <a
                  href="https://www.linkedin.com/in/fkane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  LinkedIn
                </a>
                <a
                  href="https://www.facebook.com/frank.kane.90226"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Facebook
                </a>
                <a
                  href="https://www.udemy.com/user/frankkane"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline hover:text-white"
                >
                  Udemy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold tracking-wider uppercase text-amber-300">
              Newsletter
            </h4>
            <p className="mt-4 text-xs text-white/80">
              Stay updated with new courses &amp; AI tutorials.
            </p>
            <form onSubmit={handleSubscribe} className="mt-3 flex gap-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="w-full rounded-lg bg-white px-3 py-2 text-xs text-slate-900 outline-none"
              />
              <button
                type="submit"
                className="rounded-lg bg-amber-400 px-3 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </form>
            {newsletterMsg && (
              <p className="mt-2 text-[11px] text-amber-200">{newsletterMsg}</p>
            )}
          </div>
        </div>

        <div className="mt-10 border-t border-white/15 pt-6 flex flex-col items-center justify-between gap-3 text-[11px] text-white/70 sm:flex-row">
          <p>© {new Date().getFullYear()} Sundog Education. All Rights Reserved.</p>
          <p>Powered by Next.js, Lenis, GSAP &amp; MongoDB Atlas</p>
        </div>
      </div>
    </footer>
  );
}
