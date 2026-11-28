"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  CheckCircle2,
  ArrowLeft,
  Shuffle,
  Clock,
  Receipt,
  PlayCircle,
  Loader2,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import { RANDOM_VIDEOS } from "@/lib/seedData";

interface VideoItem {
  id: string;
  title: string;
  topic: string;
  youtubeId: string;
  duration: string;
  description: string;
}

interface OrderDetails {
  orderNumber: string;
  courseTitle: string;
  customerName: string;
  customerEmail: string;
  amountPaid: number;
  paymentMethod: string;
  createdAt: string;
  assignedVideo: VideoItem;
}

export default function WatchOrderPage() {
  const params = useParams<{ orderNumber: string }>();
  const orderNumber = params?.orderNumber;

  const [order, setOrder] = useState<OrderDetails | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!orderNumber) return;
    const loadOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${orderNumber}`);
        const data = await res.json();
        if (!res.ok || !data.order) {
          setError(data.error || "Order not found.");
        } else {
          setOrder(data.order);
          setActiveVideo(data.order.assignedVideo);
        }
      } catch {
        setError("Failed to load your course stream.");
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [orderNumber]);

  const handleShuffleVideo = () => {
    const others = RANDOM_VIDEOS.filter((v) => v.id !== activeVideo?.id);
    const next = others[Math.floor(Math.random() * others.length)];
    if (next) setActiveVideo(next);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Sundog Education Catalog
        </Link>

        {loading ? (
          <div className="mt-16 flex flex-col items-center justify-center gap-3 text-slate-400">
            <Loader2 className="h-8 w-8 animate-spin text-amber-500" />
            <p className="text-sm">Loading your course video stream...</p>
          </div>
        ) : error || !order || !activeVideo ? (
          <div className="mt-12 rounded-2xl border border-slate-800 bg-slate-900 p-10 text-center">
            <p className="text-lg font-bold text-rose-400">
              {error || "Could not load video."}
            </p>
            <Link
              href="/"
              className="mt-4 inline-block rounded-xl bg-orange-600 px-5 py-2.5 text-sm font-bold text-white"
            >
              Return Home
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-8">
            {/* Purchase Confirmed Banner */}
            <div className="flex flex-col gap-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-400" />
                <div>
                  <h1 className="text-base font-bold text-white sm:text-lg">
                    Purchase Confirmed! Welcome, {order.customerName}
                  </h1>
                  <p className="text-xs text-emerald-200/80 sm:text-sm">
                    You enrolled in <strong>{order.courseTitle}</strong> • Order{" "}
                    <span className="font-mono font-semibold">
                      {order.orderNumber}
                    </span>
                  </p>
                </div>
              </div>

              <button
                onClick={handleShuffleVideo}
                className="inline-flex items-center gap-2 self-start rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-lg transition hover:bg-amber-400 sm:self-center cursor-pointer"
              >
                <Shuffle className="h-4 w-4" />
                Play Another Random Video
              </button>
            </div>

            {/* Video Player & Playlist Grid */}
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8 space-y-4">
                <div className="overflow-hidden rounded-2xl border border-slate-800 bg-black shadow-2xl">
                  <div className="aspect-video w-full">
                    <iframe
                      key={activeVideo.youtubeId}
                      className="h-full w-full"
                      src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?autoplay=1&rel=0`}
                      title={activeVideo.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-orange-500/15 px-3 py-1 text-xs font-semibold text-orange-400">
                      {activeVideo.topic}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {activeVideo.duration}
                    </span>
                  </div>
                  <h2 className="mt-3 text-xl font-extrabold text-white">
                    {activeVideo.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                    {activeVideo.description}
                  </p>
                </div>
              </div>

              {/* Sidebar: Receipt & Random Video Queue */}
              <div className="lg:col-span-4 space-y-6">
                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-white">
                    <Receipt className="h-4 w-4 text-amber-400" />
                    Order Receipt
                  </div>
                  <dl className="mt-4 space-y-2.5 text-xs">
                    <div className="flex justify-between">
                      <dt className="text-slate-400">Order ID</dt>
                      <dd className="font-mono font-semibold text-white">
                        {order.orderNumber}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-400">Student</dt>
                      <dd className="text-slate-200">{order.customerName}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-400">Email</dt>
                      <dd className="text-slate-200">{order.customerEmail}</dd>
                    </div>
                    <div className="flex justify-between">
                      <dt className="text-slate-400">Payment</dt>
                      <dd className="text-slate-200">{order.paymentMethod}</dd>
                    </div>
                    <div className="flex justify-between border-t border-slate-800 pt-2.5">
                      <dt className="font-semibold text-slate-300">
                        Total Paid
                      </dt>
                      <dd className="font-extrabold text-emerald-400">
                        ${order.amountPaid}.00
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                  <h3 className="text-sm font-bold text-white">
                    Featured Random Videos
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {RANDOM_VIDEOS.map((vid) => {
                      const isCurrent = vid.id === activeVideo.id;
                      return (
                        <button
                          key={vid.id}
                          onClick={() => setActiveVideo(vid)}
                          className={`flex w-full items-start gap-3 rounded-xl border p-3 text-left transition cursor-pointer ${
                            isCurrent
                              ? "border-amber-500/60 bg-amber-500/10"
                              : "border-slate-800 bg-slate-950/60 hover:border-slate-700"
                          }`}
                        >
                          <PlayCircle
                            className={`mt-0.5 h-4 w-4 shrink-0 ${
                              isCurrent ? "text-amber-400" : "text-slate-500"
                            }`}
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold text-white">
                              {vid.title}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {vid.topic} • {vid.duration}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
