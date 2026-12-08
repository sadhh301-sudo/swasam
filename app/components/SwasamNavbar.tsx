"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  IconBank,
  IconChart,
  IconShield,
  IconWallet,
  SwasamCrest,
} from "./SwasamIcons";

const navLinks = [
  { label: "Overview", href: "#overview", icon: null },
  { label: "Features", href: "#features", icon: null },
  { label: "Reports", href: "#reports", icon: IconChart },
  { label: "Operations", href: "#operational-flows", icon: IconBank },
  { label: "Calculator", href: "#calculators", icon: IconWallet },
  { label: "Security", href: "#data-safety", icon: IconShield },
];

export function SwasamNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-slate-800/80 bg-[#060814]/85 py-2.5 shadow-2xl shadow-cyan-950/30 backdrop-blur-xl"
          : "bg-transparent py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 sm:px-6 lg:gap-5 lg:px-8">
        {/* Brand Logo */}
        <a href="#overview" className="flex shrink-0 items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-[22%] bg-white p-1 shadow-md ring-1 ring-slate-200/20 sm:h-12 sm:w-12">
            <SwasamCrest className="h-full w-full" />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-white sm:text-[17px]">
              SWASAM
            </span>
            <span className="block text-[7.5px] font-bold uppercase tracking-[0.08em] text-orange-400 sm:text-[8.5px]">
              Sanga &amp; Bank Ledger System
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav
          className="hidden flex-1 items-center justify-center gap-1 lg:flex xl:gap-4"
          aria-label="Primary Navigation"
        >
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-[11px] font-bold text-slate-300 transition hover:bg-white/5 hover:text-cyan-400 xl:text-[13px]"
              >
                {Icon && <Icon className="hidden h-3.5 w-3.5 xl:block" />}
                <span>{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex xl:gap-3">
          <Link
            href="/admin"
            className="rounded-xl border border-slate-800 bg-slate-900/60 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-cyan-500/40 hover:text-cyan-400"
          >
            Admin
          </Link>
          <a
            href="#enroll"
            className="group rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 p-0.5 shadow-lg shadow-cyan-500/20"
          >
            <span className="block rounded-[10px] bg-[#060814] px-3 py-1.5 text-xs font-bold text-white transition group-hover:bg-transparent xl:px-4 xl:py-2 xl:text-sm">
              Join SWASAM
            </span>
          </a>
        </div>

        {/* Mobile Menu Button */}
        <div className="ml-auto flex items-center gap-2 lg:hidden">
          <Link
            href="/admin"
            className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs font-bold text-cyan-300"
          >
            Admin
          </Link>
          <a
            href="#enroll"
            className="rounded-lg bg-gradient-to-r from-cyan-500 to-indigo-600 px-3 py-1.5 text-xs font-bold text-white"
          >
            Join
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className="rounded-xl border border-slate-800 bg-slate-900/80 p-2 text-slate-200 transition hover:border-cyan-500/50 hover:text-cyan-400"
          >
            {mobileOpen ? (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-800/80 bg-[#060814]/95 px-4 py-4 backdrop-blur-xl lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/5 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#faq"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-slate-200 transition hover:bg-white/5 hover:text-cyan-400"
            >
              FAQ
            </a>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-bold text-cyan-300 transition hover:bg-white/5 hover:text-cyan-400"
            >
              Admin Console
            </Link>
            <a
              href="#enroll"
              onClick={() => setMobileOpen(false)}
              className="mt-2 rounded-xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 px-4 py-3 text-center text-sm font-bold text-white"
            >
              Request SWASAM Onboarding
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
