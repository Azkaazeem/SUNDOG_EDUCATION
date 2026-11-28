"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShoppingBag, Mail, MapPin, Search, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenOrders?: () => void;
  ordersCount?: number;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/programs", label: "Programs" },
  { href: "/tracks", label: "Skill Tracks" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar({ onOpenOrders, ordersCount = 0 }: NavbarProps) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 shadow-sm">
      {/* Top Utility Bar (Desktop only) */}
      <div className="hidden bg-[#8B1E24] text-white/90 text-[11px] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-1.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-5">
            <span className="flex items-center gap-1.5">
              <MapPin className="h-3 w-3 text-amber-300" />
              Orlando, FL • Online Worldwide
            </span>
            <span className="flex items-center gap-1.5">
              <Mail className="h-3 w-3 text-amber-300" />
              support@sundog-education.com
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://www.udemy.com/user/frankkane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              Udemy
            </a>
            <a
              href="https://www.youtube.com/c/SundogEducation"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              YouTube
            </a>
            <a
              href="https://www.linkedin.com/in/fkane"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>

      {/* Main White Navigation */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2.5 sm:px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="https://sundog-education.com/wp-content/uploads/2023/10/SunDog-Education-WithFrankKane-LogoHORZ.png"
              alt="Sundog Education with Frank Kane"
              className="h-9 sm:h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Links */}
          <nav className="hidden items-center gap-7 text-xs font-bold tracking-wider text-slate-700 uppercase lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={
                    isActive
                      ? "text-[#8B1E24] border-b-2 border-[#8B1E24] pb-0.5"
                      : "hover:text-[#8B1E24] transition"
                  }
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {onOpenOrders && (
              <button
                onClick={onOpenOrders}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 transition hover:bg-slate-100"
              >
                <ShoppingBag className="h-3.5 w-3.5 text-[#8B1E24]" />
                <span>My Purchases</span>
                {ordersCount > 0 && (
                  <span className="rounded-full bg-[#8B1E24] px-1.5 py-0.5 text-[10px] font-bold text-white">
                    {ordersCount}
                  </span>
                )}
              </button>
            )}
            <Link
              href="/programs"
              className="rounded-lg bg-[#8B1E24] px-4 py-2.5 text-xs font-bold tracking-wide text-white uppercase shadow-sm transition hover:bg-[#70161b] hover:shadow-md"
            >
              Enroll Now
            </Link>
            <Link
              href="/programs"
              aria-label="Search courses"
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
            >
              <Search className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Only */}
          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex items-center justify-center rounded-lg p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-6 w-6 text-[#8B1E24]" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileOpen && (
          <div className="border-t border-slate-100 bg-white px-4 py-4 space-y-3 lg:hidden">
            <nav className="flex flex-col space-y-2">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wider ${
                      isActive
                        ? "bg-rose-50 text-[#8B1E24]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-2 border-t border-slate-100 pt-3">
              {onOpenOrders && (
                <button
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenOrders();
                  }}
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold text-slate-700"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-[#8B1E24]" />
                  My Purchases {ordersCount > 0 ? `(${ordersCount})` : ""}
                </button>
              )}
              <Link
                href="/programs"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg bg-[#8B1E24] px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wide text-white"
              >
                Enroll Now
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
