"use client";

import React from "react";
import Link from "next/link";
import { X, Play, Receipt, ExternalLink } from "lucide-react";

export interface OrderRecord {
  _id: string;
  orderNumber: string;
  courseTitle: string;
  customerName: string;
  customerEmail: string;
  amountPaid: number;
  createdAt: string;
  assignedVideo: {
    title: string;
    topic: string;
    duration: string;
  };
}

interface OrdersDrawerProps {
  open: boolean;
  onClose: () => void;
  orders: OrderRecord[];
}

export default function OrdersDrawer({
  open,
  onClose,
  orders,
}: OrdersDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-2">
            <Receipt className="h-5 w-5 text-orange-600" />
            <h3 className="text-base font-bold text-slate-900">
              Recent Purchases
            </h3>
          </div>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-600 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {orders.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center">
              <p className="text-sm font-medium text-slate-600">
                No purchases yet.
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Buy any course to unlock your instant video stream.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order._id}
                className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 transition hover:border-orange-300"
              >
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono font-semibold text-orange-700">
                    {order.orderNumber}
                  </span>
                  <span>${order.amountPaid}</span>
                </div>
                <h4 className="mt-1.5 text-sm font-bold text-slate-900">
                  {order.courseTitle}
                </h4>
                <p className="mt-1 text-xs text-slate-500">
                  {order.customerName} ({order.customerEmail})
                </p>
                <div className="mt-3 flex items-center justify-between border-t border-slate-200/80 pt-3">
                  <span className="text-xs text-slate-600 truncate max-w-[190px]">
                    Video: {order.assignedVideo?.topic || "Course Lesson"}
                  </span>
                  <Link
                    href={`/watch/${order.orderNumber}`}
                    onClick={onClose}
                    className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-slate-800"
                  >
                    <Play className="h-3 w-3" />
                    Watch
                    <ExternalLink className="h-3 w-3 opacity-70" />
                  </Link>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
