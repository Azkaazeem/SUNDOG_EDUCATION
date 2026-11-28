"use client";

import React, { useState } from "react";
import { MapPin, Phone, Mail, Send, CheckCircle2, Clock } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSending(true);
    setStatus("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (res.ok) {
        setStatus("Thanks! Your message has been received and saved.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("Please check your email and try again.");
      }
    } catch {
      setStatus("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900">
      <Navbar />

      <section className="bg-slate-950 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold tracking-[0.2em] text-amber-400 uppercase">
            Get In Touch
          </p>
          <h1 className="mt-2 text-4xl font-extrabold">
            Contact Sundog Education
          </h1>
          <p className="mt-3 max-w-xl text-sm text-slate-300">
            Questions about team licensing, certifications, or course
            recommendations? Send us a note.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <h2 className="text-lg font-extrabold text-slate-900">
                Contact Information
              </h2>
              <div className="space-y-4 text-xs text-slate-600">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Headquarters</div>
                    <div>Orlando, Florida, USA</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Mail className="h-4 w-4 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Email</div>
                    <div>support@sundog-education.com</div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="h-4 w-4 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Official Channels</div>
                    <div className="flex flex-wrap gap-3 mt-1 text-[#8B1E24] font-semibold">
                      <a href="https://www.youtube.com/c/SundogEducation" target="_blank" rel="noopener noreferrer" className="hover:underline">YouTube</a>
                      <a href="https://www.linkedin.com/in/fkane" target="_blank" rel="noopener noreferrer" className="hover:underline">LinkedIn</a>
                      <a href="https://www.facebook.com/frank.kane.90226" target="_blank" rel="noopener noreferrer" className="hover:underline">Facebook</a>
                      <a href="https://www.udemy.com/user/frankkane" target="_blank" rel="noopener noreferrer" className="hover:underline">Udemy</a>
                    </div>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="h-4 w-4 text-[#8B1E24] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-slate-900">Office Hours</div>
                    <div>Mon – Fri: 9:00 AM – 6:00 PM PST</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm space-y-4"
            >
              <h2 className="text-xl font-extrabold text-slate-900">
                Send Us a Message
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-xs outline-none focus:border-[#8B1E24]"
                />
                <input
                  type="email"
                  required
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 px-4 py-3 text-xs outline-none focus:border-[#8B1E24]"
                />
              </div>
              <textarea
                required
                rows={5}
                placeholder="How can we help you?"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full rounded-lg border border-slate-200 px-4 py-3 text-xs outline-none focus:border-[#8B1E24]"
              />
              {status && (
                <div className="flex items-center gap-2 rounded-lg bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                  {status}
                </div>
              )}
              <button
                type="submit"
                disabled={sending}
                className="inline-flex items-center gap-2 rounded-lg bg-[#8B1E24] px-6 py-3 text-xs font-bold text-white uppercase transition hover:bg-[#70161b] disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5" />
                {sending ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
