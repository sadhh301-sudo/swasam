"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  appCarouselScreens,
  faqs,
  operationalFlowSteps,
  reviews,
  showcaseTabs,
  type OperationalFlowStep,
  type ShowcaseTabItem,
} from "../data";
import {
  IconArrowRight,
  IconCheck,
  IconChevronDown,
  IconStar,
  SwasamCrest,
} from "./SwasamIcons";
import {
  SwasamCarouselDots,
  SwasamMobileCarousel,
  useSnapTrack,
} from "./SwasamMobileCarousel";

/* -------------------------------------------------------------------------- */
/* Operational Flows                                                          */
/* -------------------------------------------------------------------------- */

function FlowStepContent({
  step,
  nav,
}: {
  step: OperationalFlowStep;
  nav?: ReactNode;
}) {
  return (
    <div className="grid items-center gap-8 lg:grid-cols-12">
      <div className="lg:col-span-7">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
          Step {step.stepNumber} · {step.subtitle}
        </span>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {step.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {step.description}
        </p>

        <ul className="mt-6 space-y-3">
          {step.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-sm text-slate-200"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>

        {nav}
      </div>

      {/* Right Dark Ledger Preview Card */}
      <div className="lg:col-span-5">
        <div className="rounded-2xl border border-cyan-500/30 bg-slate-950 p-6 glow-cyan-lg">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-emerald-400">
              {step.ledgerBadge}
            </span>
            <span className="font-mono text-xs text-slate-500">
              SWASAM CORE
            </span>
          </div>

          <h4 className="mt-4 text-sm font-bold text-white">
            {step.ledgerTitle}
          </h4>

          <div className="mt-4 space-y-3">
            {step.ledgerRows.map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-[#0b1120] px-4 py-3"
              >
                <span className="text-xs text-slate-400">{row.label}</span>
                <span
                  className={`text-right font-mono text-xs font-bold ${
                    row.tone === "emerald"
                      ? "text-emerald-400"
                      : row.tone === "amber"
                        ? "text-amber-400"
                        : "text-cyan-400"
                  }`}
                >
                  {row.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function SwasamOperationalFlows() {
  const [activeIndex, setActiveIndex] = useState(0);
  const current = operationalFlowSteps[activeIndex];

  return (
    <section
      id="operational-flows"
      className="border-b border-slate-800/80 bg-[#080d1a] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            End-to-End Group &amp; Bank Workflow
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Step-by-Step{" "}
            <span className="gradient-text-neon">Group Operations</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Follow how SWASAM takes a community circle from initial onboarding
            to automated bank reconciliation and annual profit sharing.
          </p>
        </div>

        {/* Phones & small tablets: swipe one step at a time */}
        <div className="mt-10 md:hidden">
          <SwasamMobileCarousel label="Group operations steps">
            {operationalFlowSteps.map((step) => (
              <div
                key={step.id}
                className="glass-panel-dark rounded-3xl p-5 sm:p-8"
              >
                <FlowStepContent step={step} />
              </div>
            ))}
          </SwasamMobileCarousel>
        </div>

        {/* md and up: original pill selector + active step card */}
        <div className="hidden md:block">
          {/* Scrollable Step Pill Selector */}
          <div className="mt-10 flex items-center justify-start gap-2.5 overflow-x-auto pb-2 sm:justify-center">
            {operationalFlowSteps.map((step, index) => {
              const active = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20"
                      : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40 hover:text-white"
                  }`}
                >
                  <span className="mr-1.5 font-mono opacity-80">
                    {step.stepNumber}.
                  </span>
                  {step.shortTitle}
                </button>
              );
            })}
          </div>

          {/* Active Step Split Card */}
          <div className="glass-panel-dark mx-auto mt-8 max-w-5xl rounded-3xl p-5 sm:p-8 lg:p-12">
            <FlowStepContent
              step={current}
              nav={
                <div className="mt-8 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === 0 ? operationalFlowSteps.length - 1 : prev - 1
                      )
                    }
                    className="rounded-xl border border-slate-700/80 bg-slate-900/90 px-4 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
                  >
                    ← Previous
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === operationalFlowSteps.length - 1 ? 0 : prev + 1
                      )
                    }
                    className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white transition hover:opacity-95"
                  >
                    <span>Next Step</span>
                    <IconArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* Showcase (#showcase)                                                       */
/* -------------------------------------------------------------------------- */

function ShowcasePanelContent({ tab }: { tab: ShowcaseTabItem }) {
  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      <div className="lg:col-span-6">
        <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
          {tab.label}
        </span>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
          {tab.title}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
          {tab.subtitle}
        </p>

        <ul className="mt-6 space-y-3">
          {tab.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex items-start gap-3 text-sm text-slate-200"
            >
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400">
                <IconCheck className="h-3.5 w-3.5" />
              </span>
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Phone Mockup Preview */}
      <div className="flex justify-center lg:col-span-6">
        <div className="w-full max-w-[270px] rounded-[40px] border border-slate-700/70 bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 p-3 shadow-2xl glow-purple-lg sm:w-[300px] sm:max-w-none">
          <div className="rounded-[32px] bg-[#050814] p-4">
            <div className="mx-auto mb-4 h-4 w-24 rounded-full bg-slate-900" />
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex min-w-0 items-center gap-2">
                <SwasamCrest className="h-7 w-7 shrink-0" />
                <span className="truncate text-xs font-bold text-white">
                  {tab.screenTitle}
                </span>
              </div>
              <span className="shrink-0 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
                {tab.screenBadge}
              </span>
            </div>

            <div className="mt-4 rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-cyan-950/70 via-[#0b1120] to-purple-950/60 p-4">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                {tab.primaryMetricLabel}
              </p>
              <p className="mt-1 font-mono text-2xl font-black text-white">
                {tab.primaryMetricValue}
              </p>
            </div>

            <div className="mt-4 space-y-2.5">
              {tab.rows.map((row) => (
                <div
                  key={row.title}
                  className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-900/70 px-3 py-2.5"
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-xs font-bold text-white">
                      {row.title}
                    </p>
                    <p className="truncate font-mono text-[10px] text-slate-400">
                      {row.meta}
                    </p>
                  </div>
                  <span
                    className={`shrink-0 font-mono text-xs font-bold ${
                      row.positive ? "text-emerald-400" : "text-cyan-400"
                    }`}
                  >
                    {row.amount}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function SwasamServicesSection() {
  const [activeTabId, setActiveTabId] = useState(showcaseTabs[0].id);
  const current =
    showcaseTabs.find((tab) => tab.id === activeTabId) ?? showcaseTabs[0];

  return (
    <section
      id="showcase"
      className="border-y border-slate-800/80 bg-[#080d1a] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-purple-500/30 bg-purple-950/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-purple-300">
            Mobile &amp; Web Experience
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            SWASAM System{" "}
            <span className="gradient-text-neon">Screens &amp; Dashboards</span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Switch between modules to preview how treasurers, group leaders, and
            cooperative bank coordinators inspect real-time balances.
          </p>
        </div>

        {/* Phones & small tablets: swipe between the three modules */}
        <div className="mt-9 md:hidden">
          <SwasamMobileCarousel label="System screens">
            {showcaseTabs.map((tab) => (
              <div
                key={tab.id}
                className="glass-panel-dark rounded-3xl p-6 sm:p-10"
              >
                <ShowcasePanelContent tab={tab} />
              </div>
            ))}
          </SwasamMobileCarousel>
        </div>

        {/* md and up: original tab switcher + split card */}
        <div className="hidden md:block">
          {/* Centered 3-Tab Switcher */}
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            {showcaseTabs.map((tab) => {
              const active = tab.id === activeTabId;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTabId(tab.id)}
                  className={`rounded-2xl px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                    active
                      ? "bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25"
                      : "border border-slate-800 bg-slate-900/80 text-slate-300 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* 12-Col Showcase Split */}
          <div className="glass-panel-dark mx-auto mt-10 max-w-5xl rounded-3xl p-6 sm:p-10">
            <ShowcasePanelContent tab={current} />
          </div>
        </div>

        {/* Horizontal App Screens Carousel */}
        <SwasamScreensCarousel />
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* App Screens Carousel                                                       */
/* -------------------------------------------------------------------------- */

const screenAccentStyles = {
  cyan: "border-cyan-500/35 from-cyan-950/70 via-[#0b1120] to-slate-950",
  emerald: "border-emerald-500/35 from-emerald-950/70 via-[#0b1120] to-slate-950",
  indigo: "border-indigo-500/35 from-indigo-950/70 via-[#0b1120] to-slate-950",
  purple: "border-purple-500/35 from-purple-950/70 via-[#0b1120] to-slate-950",
  amber: "border-amber-500/35 from-amber-950/70 via-[#0b1120] to-slate-950",
};

export function SwasamScreensCarousel() {
  const count = appCarouselScreens.length;
  const { trackRef, active, goTo, onScroll } = useSnapTrack(count);
  const [paused, setPaused] = useState(false);

  // Autoplay: restarts after every slide change (including manual swipes).
  // A touch or mouse hover pauses it; the Play button resumes it.
  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(() => {
      goTo((active + 1) % count);
    }, 4200);
    return () => window.clearTimeout(timer);
  }, [paused, active, count, goTo]);

  return (
    <div className="mx-auto mt-14 max-w-6xl">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-400">
            Mobile Screen Strip
          </p>
          <h3 className="text-lg font-extrabold text-white sm:text-xl">
            Swipe Through SWASAM’s Mobile Workflows
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goTo((active - 1 + count) % count)}
            aria-label="Previous screen"
            className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-500/40 hover:text-white"
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 font-mono text-[11px] font-bold text-cyan-400 transition hover:border-cyan-500/40"
          >
            {paused ? "Play" : "Pause"}
          </button>
          <button
            type="button"
            onClick={() => goTo((active + 1) % count)}
            aria-label="Next screen"
            className="rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-500/40 hover:text-white"
          >
            →
          </button>
        </div>
      </div>

      {/* Touch-Swipe Snap Track */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="SWASAM mobile screens"
      >
        <div
          ref={trackRef}
          onScroll={onScroll}
          onTouchStart={() => setPaused(true)}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") setPaused(true);
          }}
          onPointerLeave={(e) => {
            if (e.pointerType === "mouse") setPaused(false);
          }}
          className="relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {appCarouselScreens.map((screen, idx) => (
            <div
              key={screen.id}
              role="group"
              aria-roledescription="slide"
              aria-label={`${idx + 1} of ${count}`}
              onClick={() => goTo(idx)}
              className={`w-[82%] min-w-0 shrink-0 snap-center snap-always cursor-pointer rounded-3xl border bg-gradient-to-b p-5 transition sm:w-[46%] lg:w-[31%] ${
                screenAccentStyles[screen.accent]
              } ${
                active === idx
                  ? "ring-1 ring-cyan-400/50"
                  : "opacity-90 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="font-mono text-[10px] font-bold tracking-wider text-cyan-300">
                  {screen.tag}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
                  {screen.badge}
                </span>
              </div>

              <h4 className="mt-3 text-base font-extrabold text-white">
                {screen.title}
              </h4>

              <div className="mt-3 rounded-2xl border border-white/10 bg-slate-950/75 p-3.5">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                  {screen.metricLabel}
                </p>
                <p className="mt-1 font-mono text-xl font-black text-white">
                  {screen.metricValue}
                </p>
              </div>

              <div className="mt-3 space-y-2">
                {screen.items.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 rounded-xl border border-slate-800/80 bg-slate-900/60 px-3 py-2 text-xs"
                  >
                    <span className="text-slate-400">{item.label}</span>
                    <span className="font-mono font-bold text-slate-100">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Dot Indicators (follow the real scroll position) */}
      <div className="mt-3">
        <SwasamCarouselDots
          count={count}
          active={active}
          onSelect={goTo}
          label="View screen"
        />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Reviews carousel (unchanged)                                               */
/* -------------------------------------------------------------------------- */

export function SwasamReviewsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  function prev() {
    setActiveIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));
  }

  function next() {
    setActiveIndex((i) => (i === reviews.length - 1 ? 0 : i + 1));
  }

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (delta > 40) next();
    if (delta < -40) prev();
    touchStartX.current = null;
  }

  return (
    <section
      id="reviews"
      className="border-y border-slate-800/80 bg-[#080d1a] py-20 md:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-400">
            Community Trust
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Loved by <span className="gradient-text-neon">Group Leaders</span>{" "}
            Across Communities
          </h2>
        </div>

        {/* Summary Rating Bar */}
        <div className="glass-panel-dark mx-auto mt-10 grid max-w-4xl grid-cols-2 items-center gap-6 rounded-3xl p-6 sm:grid-cols-4 sm:p-7">
          <div className="flex items-center gap-3">
            <span className="text-4xl font-black text-white">4.9</span>
            <div>
              <div className="flex items-center gap-0.5 text-amber-400">
                <IconStar className="h-3.5 w-3.5" />
                <IconStar className="h-3.5 w-3.5" />
                <IconStar className="h-3.5 w-3.5" />
                <IconStar className="h-3.5 w-3.5" />
                <IconStar className="h-3.5 w-3.5" />
              </div>
              <p className="mt-0.5 text-xs text-slate-400">Leader Rating</p>
            </div>
          </div>
          <div className="border-l border-slate-800 pl-5">
            <p className="font-mono text-2xl font-black text-cyan-400">100%</p>
            <p className="text-xs text-slate-400">Cash-Bank Accuracy</p>
          </div>
          <div className="border-l border-slate-800 pl-5">
            <p className="font-mono text-2xl font-black text-emerald-400">1,480+</p>
            <p className="text-xs text-slate-400">Active Thrift Circles</p>
          </div>
          <div className="border-l border-slate-800 pl-5">
            <p className="font-mono text-2xl font-black text-indigo-400">24/7</p>
            <p className="text-xs text-slate-400">Digital Passbook Access</p>
          </div>
        </div>

        {/* Mobile-Responsive Touch Carousel (1 card mobile / 2 md / 3 lg) */}
        <div
          className="mt-10 overflow-hidden"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div className="grid grid-cols-1 gap-6 md:hidden">
            {(() => {
              const review = reviews[activeIndex % reviews.length];
              return (
                <blockquote
                  key={review.name}
                  className="glass-panel-dark flex flex-col justify-between rounded-3xl border-cyan-500/25 p-6 transition"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                      </div>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                        {review.badge}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      “{review.quote}”
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-sm font-bold text-white">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.role}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cyan-400">
                      {review.location}
                    </p>
                  </footer>
                </blockquote>
              );
            })()}
          </div>

          <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3">
            {[0, 1, 2].map((offset) => {
              const review = reviews[(activeIndex + offset) % reviews.length];
              return (
                <blockquote
                  key={`${review.name}-${offset}`}
                  className={`glass-panel-dark flex flex-col justify-between rounded-3xl p-6 transition hover:border-cyan-500/40 ${
                    offset === 2 ? "md:hidden lg:flex" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5 text-amber-400">
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                        <IconStar className="h-3.5 w-3.5" />
                      </div>
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                        {review.badge}
                      </span>
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-slate-300">
                      “{review.quote}”
                    </p>
                  </div>
                  <footer className="mt-5 border-t border-slate-800/80 pt-4">
                    <p className="text-sm font-bold text-white">{review.name}</p>
                    <p className="text-xs text-slate-400">{review.role}</p>
                    <p className="mt-0.5 font-mono text-[11px] text-cyan-400">
                      {review.location}
                    </p>
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>

        {/* Carousel Controls */}
        <div className="mt-8 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous review"
            className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
          >
            ← Prev
          </button>
          <div className="flex items-center gap-2">
            {reviews.map((r, i) => (
              <button
                key={r.name}
                type="button"
                aria-label={`Show review ${i + 1}`}
                onClick={() => setActiveIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === activeIndex ? "w-6 bg-cyan-400" : "w-2 bg-slate-700"
                }`}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={next}
            aria-label="Next review"
            className="rounded-xl border border-slate-800 bg-slate-900 px-4 py-2 text-xs font-bold text-slate-300 transition hover:border-cyan-500/40 hover:text-white"
          >
            Next →
          </button>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/* FAQ accordion (unchanged)                                                  */
/* -------------------------------------------------------------------------- */

export function SwasamFaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="bg-[#060814] py-20 md:py-24">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/50 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
            Frequently Asked Questions
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Everything About{" "}
            <span className="gradient-text-neon">SWASAM Operations</span>
          </h2>
        </div>

        <div className="mt-10 space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                className={`glass-panel-dark rounded-2xl transition ${
                  isOpen ? "border-cyan-500/40" : "hover:border-slate-700"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-sm font-bold text-white sm:text-base">
                    {faq.question}
                  </span>
                  <IconChevronDown
                    className={`h-5 w-5 shrink-0 text-cyan-400 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-slate-800/80 px-6 pb-5 pt-4 text-sm leading-relaxed text-slate-300">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
