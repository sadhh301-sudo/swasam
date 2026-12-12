"use client";

import Link from "next/link";

import { SwasamCalculator } from "./components/SwasamCalculator";
import {
  IconArrowRight,
  IconBank,
  IconCalendar,
  IconChart,
  IconCheck,
  IconShield,
  IconStar,
  IconUsers,
  IconWallet,
  SwasamCrest,
} from "./components/SwasamIcons";
import { SwasamInquiryForm } from "./components/SwasamInquiryForm";
import { SwasamMobileCarousel } from "./components/SwasamMobileCarousel";
import { SwasamNavbar } from "./components/SwasamNavbar";
import {
  SwasamFaqAccordion,
  SwasamOperationalFlows,
  SwasamReviewsCarousel,
  SwasamServicesSection,
} from "./components/SwasamServicesSection";
import {
  featureCards,
  heroChecklist,
  safetyPillars,
  structuredReports,
  type FeatureCardItem,
} from "./data";

function FeatureIcon({ iconKey }: { iconKey: FeatureCardItem["iconKey"] }) {
  switch (iconKey) {
    case "users":
      return <IconUsers className="h-6 w-6 text-cyan-400" />;
    case "wallet":
      return <IconWallet className="h-6 w-6 text-emerald-400" />;
    case "bank":
      return <IconBank className="h-6 w-6 text-indigo-400" />;
    case "chart":
      return <IconChart className="h-6 w-6 text-purple-400" />;
    case "calendar":
      return <IconCalendar className="h-6 w-6 text-amber-400" />;
    case "shield":
      return <IconShield className="h-6 w-6 text-rose-400" />;
  }
}

const featureAccentClasses: Record<
  FeatureCardItem["accent"],
  { border: string; ring: string; pill: string }
> = {
  cyan: {
    border: "hover:border-cyan-500/40",
    ring: "from-cyan-500/60 to-blue-500/60",
    pill: "border-cyan-500/30 bg-cyan-950/60 text-cyan-300",
  },
  emerald: {
    border: "hover:border-emerald-500/40",
    ring: "from-emerald-500/60 to-teal-500/60",
    pill: "border-emerald-500/30 bg-emerald-950/60 text-emerald-300",
  },
  indigo: {
    border: "hover:border-indigo-500/40",
    ring: "from-indigo-500/60 to-cyan-500/60",
    pill: "border-indigo-500/30 bg-indigo-950/60 text-indigo-300",
  },
  purple: {
    border: "hover:border-purple-500/40",
    ring: "from-purple-500/60 to-indigo-500/60",
    pill: "border-purple-500/30 bg-purple-950/60 text-purple-300",
  },
  amber: {
    border: "hover:border-amber-500/40",
    ring: "from-amber-500/60 to-orange-500/60",
    pill: "border-amber-500/30 bg-amber-950/60 text-amber-300",
  },
  rose: {
    border: "hover:border-rose-500/40",
    ring: "from-rose-500/60 to-pink-500/60",
    pill: "border-rose-500/30 bg-rose-950/60 text-rose-300",
  },
};

const phoneLedgerRows = [
  { label: "Thrift Batch #34", sub: "18/18 Members · Cash-to-Bank", amount: "+₹18,000", positive: true },
  { label: "Bank Linkage Line", sub: "Co-op Bank ••4821 Synced", amount: "₹18,00,000", positive: true },
  { label: "Livelihood Loan #12", sub: "EMI #09 Received", amount: "+₹4,680", positive: true },
  { label: "Reserve Dividend", sub: "Q3 Interest Credited", amount: "+₹6,420", positive: true },
];

export default function SwasamHomePage() {
  return (
    <div id="top" className="min-h-screen bg-[#060814] text-slate-300">
      <SwasamNavbar />

      <main>
        {/* 1. HERO SECTION (#overview) */}
        <section
          id="overview"
          className="relative overflow-hidden bg-[#060814] pb-20 pt-24 sm:pt-24 lg:pb-24 lg:pt-28"
        >
          {/* Ambient Background Glow Orbs */}
          <div
            className="pointer-events-none absolute -left-32 top-16 h-[440px] w-[440px] rounded-full bg-gradient-to-tr from-cyan-600/25 via-indigo-600/25 to-purple-600/25 blur-[130px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-24 bottom-0 h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[120px]"
            aria-hidden="true"
          />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:items-start lg:gap-10">
              {/* Left Column (7 cols): Left-Aligned Copy, Features, Disclaimer, CTAs, Trust Strip */}
              <div className="flex flex-col items-start text-left lg:col-span-7">
                {/* Verification & Rating Pill Badge */}
                <div className="mb-5 inline-flex flex-wrap items-center gap-2.5 rounded-full border border-slate-800 bg-slate-900/90 px-4 py-2 shadow-inner">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span className="text-xs font-bold tracking-wide text-slate-200">
                    Verified Cooperative &amp; Bank Platform
                  </span>
                  <span className="text-slate-600">|</span>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-amber-400">
                    <IconStar className="h-3.5 w-3.5" />
                    4.9/5 Rating
                  </span>
                </div>

                {/* Gradient Heading */}
                <h1 className="text-3xl font-black leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.5rem] xl:text-6xl">
                  Manage Your Group &amp; Bank Ledgers with{" "}
                  <span className="gradient-text-neon">SWASAM</span>
                </h1>

                {/* Multi-Paragraph Description + Key Features */}
                <div className="mt-5 mb-7 max-w-2xl space-y-3.5">
                  <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                    SWASAM replaces manual paper notebooks and cash-book errors
                    for women’s Self-Help Groups (SHGs), community collectives, and
                    cooperative credit circles with one transparent digital
                    system.
                  </p>
                  <p className="text-base leading-relaxed text-slate-300 sm:text-lg">
                    Record weekly or monthly thrift deposits, track internal
                    member loans alongside cooperative bank credit lines, and
                    reconcile every single rupee automatically.
                  </p>

                  <div className="pt-2">
                    <p className="text-sm font-black uppercase tracking-wider text-cyan-400">
                      Key Features
                    </p>
                    <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2.5 sm:grid-cols-2">
                      {heroChecklist.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2.5 text-sm font-semibold text-slate-200"
                        >
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-400">
                            <IconCheck className="h-3.5 w-3.5" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Amber Disclaimer Box */}
                  <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 p-4 text-xs leading-relaxed text-amber-200/90">
                    <span className="font-bold text-amber-400">
                      Transparency Notice:
                    </span>{" "}
                    SWASAM is a digital group ledger and cooperative bank-linkage
                    management platform designed to maintain verified member
                    records, meeting resolutions, and bank audit trails.
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mb-9 flex w-full flex-col items-stretch gap-3.5 sm:w-auto sm:flex-row sm:items-center">
                  <a
                    href="#enroll"
                    className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 px-8 py-4 text-sm font-black text-white shadow-xl shadow-cyan-500/25 transition hover:opacity-95"
                  >
                    <span>Get SWASAM for Your Group</span>
                    <IconArrowRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#calculators"
                    className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-700/80 bg-slate-900/90 px-7 py-4 text-sm font-bold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
                  >
                    <span>Try Profit &amp; EMI Simulator</span>
                  </a>
                </div>

                {/* Bottom 3-Item Trust Strip */}
                <div className="grid w-full max-w-xl grid-cols-1 gap-3 border-t border-slate-800/80 pt-6 sm:grid-cols-3 sm:gap-4">
                  <div className="flex items-center gap-2.5">
                    <IconShield className="h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="text-xs font-bold text-slate-300">
                      3-Bearer Audit Lock
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <IconBank className="h-4 w-4 shrink-0 text-indigo-400" />
                    <span className="text-xs font-bold text-slate-300">
                      NABARD / Bank Ready
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <IconWallet className="h-4 w-4 shrink-0 text-emerald-400" />
                    <span className="text-xs font-bold text-slate-300">
                      Zero Manual Math
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column (5 cols): Large Smartphone Mockup + Floating Savings Cards */}
              <div className="relative flex justify-center lg:sticky lg:top-24 lg:col-span-5 lg:justify-end lg:self-start">
                <div className="relative w-fit">
                  {/* Ambient Behind-Phone Glow */}
                  <div
                    className="animate-pulse-glow pointer-events-none absolute left-1/2 top-8 -z-10 h-[480px] w-[290px] -translate-x-1/2 rounded-full bg-gradient-to-b from-cyan-500/30 via-indigo-500/25 to-purple-600/30 blur-[85px] sm:h-[620px] sm:w-[390px]"
                    aria-hidden="true"
                  />

                  {/* Floating Card 1: Monthly Savings (Top-Right) */}
                  <div className="animate-float glass-panel-dark absolute -top-4 -right-2 z-20 flex items-center gap-3 rounded-2xl border border-emerald-500/35 px-3.5 py-2.5 shadow-2xl sm:-top-5 sm:-right-6 sm:px-4 sm:py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-500/20 text-emerald-400">
                      <IconWallet className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Monthly Savings
                      </p>
                      <p className="font-mono text-xs font-black text-white sm:text-sm">
                        ₹18,000 / Month
                      </p>
                    </div>
                  </div>

                  {/* Floating Card 2: Annual Dividend Yield (Mid-Left outside bezel) */}
                  <div className="animate-float-delayed glass-panel-dark absolute top-[44%] z-20 hidden items-center gap-2.5 rounded-2xl border border-indigo-500/35 px-3.5 py-2.5 shadow-2xl lg:right-[calc(100%-16px)] lg:flex">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-indigo-500/20 text-indigo-400">
                      <IconChart className="h-4 w-4" />
                    </div>
                    <div className="whitespace-nowrap">
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Member Dividend
                      </p>
                      <p className="font-mono text-xs font-black text-indigo-300 sm:text-sm">
                        +₹3,702 / Year
                      </p>
                    </div>
                  </div>

                  {/* Floating Card 3: Bank Audit Match (Bottom-Left) */}
                  <div className="animate-float-delayed glass-panel-dark absolute -bottom-4 -left-2 z-20 flex items-center gap-3 rounded-2xl border border-cyan-500/35 px-3.5 py-2.5 shadow-2xl sm:-bottom-5 sm:-left-6 sm:px-4 sm:py-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/20 text-cyan-400">
                      <IconBank className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        Bank Account Audited
                      </p>
                      <p className="font-mono text-xs font-black text-cyan-300 sm:text-sm">
                        100% Cash Flow Matched
                      </p>
                    </div>
                  </div>

                  {/* Large Smartphone Mockup Frame */}
                  <div className="relative w-[285px] rounded-[44px] border border-slate-700/70 bg-gradient-to-b from-slate-700 via-slate-900 to-slate-950 p-3 shadow-2xl glow-cyan-lg sm:w-[330px] sm:rounded-[50px] sm:p-3.5 lg:w-[344px] xl:w-[356px]">
                    {/* Side Hardware Buttons */}
                    <div className="absolute -left-[3px] top-24 h-8 w-[3px] rounded-l bg-slate-600" aria-hidden="true" />
                    <div className="absolute -left-[3px] top-36 h-12 w-[3px] rounded-l bg-slate-600" aria-hidden="true" />
                    <div className="absolute -right-[3px] top-32 h-14 w-[3px] rounded-r bg-slate-600" aria-hidden="true" />

                    <div className="group flex aspect-[9/19] flex-col justify-between overflow-hidden rounded-[34px] bg-[#040712] p-4 transition-transform duration-700 hover:scale-[1.01] sm:rounded-[38px] sm:p-5">
                      <div>
                        {/* Top Notch & Status Bar */}
                        <div className="flex items-center justify-between font-mono text-[10px] text-slate-400">
                          <span>9:41</span>
                          <div className="flex h-5 w-24 items-center justify-end rounded-full bg-slate-950 px-2 ring-1 ring-slate-800">
                            <span className="h-2 w-2 rounded-full bg-indigo-950 ring-1 ring-cyan-500/40" />
                          </div>
                          <span className="text-emerald-400">5G</span>
                        </div>

                        {/* App Header */}
                        <div className="mt-4 flex items-center justify-between border-b border-slate-800/90 pb-3">
                          <div className="flex items-center gap-2.5">
                            <SwasamCrest className="h-8 w-8" />
                            <div>
                              <p className="text-xs font-extrabold tracking-tight text-white">
                                SWASAM
                              </p>
                              <p className="font-mono text-[9px] text-cyan-400">
                                Circle #SW-408
                              </p>
                            </div>
                          </div>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[9px] font-bold text-emerald-400">
                            BANK SYNCED
                          </span>
                        </div>

                        {/* Hero Balance Card Inside Phone */}
                        <div className="mt-4 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-cyan-950/70 via-[#0b1120] to-indigo-950/70 p-4">
                          <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Pooled Group &amp; Bank Corpus
                          </p>
                          <p className="mt-1 font-mono text-2xl font-black text-white sm:text-[1.65rem]">
                            ₹4,84,500
                          </p>
                          <div className="mt-2.5 flex items-center justify-between text-[10px]">
                            <span className="font-mono text-emerald-400">
                              +₹31,200 Interest YTD
                            </span>
                            <span className="font-mono text-slate-400">
                              18/18 KYC
                            </span>
                          </div>
                          {/* Progress Bar */}
                          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-900">
                            <div className="h-full w-[84%] rounded-full bg-gradient-to-r from-cyan-400 via-indigo-400 to-emerald-400" />
                          </div>
                        </div>

                        {/* Quick Sub-Metrics */}
                        <div className="mt-3 grid grid-cols-2 gap-2.5">
                          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                            <p className="text-[9px] font-semibold uppercase text-slate-400">
                              Active Loans
                            </p>
                            <p className="mt-0.5 font-mono text-xs font-bold text-white sm:text-sm">
                              ₹1,72,500
                            </p>
                          </div>
                          <div className="rounded-xl border border-slate-800 bg-slate-900/70 p-3">
                            <p className="text-[9px] font-semibold uppercase text-slate-400">
                              Repayment
                            </p>
                            <p className="mt-0.5 font-mono text-xs font-bold text-emerald-400 sm:text-sm">
                              99.2% On-Time
                            </p>
                          </div>
                        </div>

                        {/* Recent Ledger Entries Inside Phone */}
                        <div className="mt-4">
                          <div className="mb-2 flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-500">
                            <span>Verified Passbook</span>
                            <span className="text-cyan-400">LIVE</span>
                          </div>
                          <div className="space-y-2">
                            {phoneLedgerRows.map((row) => (
                              <div
                                key={row.label}
                                className="flex items-center justify-between rounded-xl border border-slate-800/80 bg-slate-950/80 px-3 py-2"
                              >
                                <div className="min-w-0 pr-2">
                                  <p className="truncate text-[11px] font-bold text-white">
                                    {row.label}
                                  </p>
                                  <p className="truncate font-mono text-[9px] text-slate-500">
                                    {row.sub}
                                  </p>
                                </div>
                                <span className="shrink-0 font-mono text-[11px] font-bold text-emerald-400">
                                  {row.amount}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Bottom Mobile Home Bar */}
                      <div className="mt-3 flex items-center justify-center pt-1">
                        <div className="h-1 w-28 rounded-full bg-slate-700/80" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FEATURES SECTION (#features) */}
        <section id="features" className="bg-[#060814] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                Core Platform Modules
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Designed for{" "}
                <span className="gradient-text-neon">
                  Full Transparency &amp; Accuracy
                </span>
              </h2>
              <p className="mt-4 text-base text-slate-400 sm:text-lg">
                Everything a Group President, Secretary, Treasurer, or
                cooperative bank coordinator needs to keep every account
                balanced.
              </p>
            </div>

            <div className="mt-12">
<SwasamMobileCarousel
 label="Platform features"
 desktopClassName="md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
>
              {featureCards.map((card) => {
                const styles = featureAccentClasses[card.accent];
                return (
                  <article
                    key={card.step}
                    className={`glass-panel-dark rounded-3xl p-8 transition duration-300 hover:-translate-y-1 ${styles.border}`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div
                        className={`rounded-2xl bg-gradient-to-br ${styles.ring} p-[1px]`}
                      >
                        <div className="flex h-14 w-14 items-center justify-center rounded-[15px] bg-[#0b1120]">
                          <FeatureIcon iconKey={card.iconKey} />
                        </div>
                      </div>
                      <span
                        className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold ${styles.pill}`}
                      >
                        {card.step}
                      </span>
                    </div>
                    <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {card.description}
                    </p>
                  </article>
                );
              })}
            </SwasamMobileCarousel>
</div>
          </div>
        </section>

        {/* 3. STRUCTURED REPORTS SECTION (#reports) */}
        <section
          id="reports"
          className="border-y border-slate-800/80 bg-[#080d1a] py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-500/30 bg-indigo-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-indigo-300">
                Audit-Ready Financial Outputs
              </span>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
                Structured Reports in{" "}
                <span className="gradient-text-neon">SWASAM</span>
              </h2>
              <p className="mt-4 text-base text-slate-400 sm:text-lg">
                Generate cooperative bank linkage scorecards, cash books, and
                annual dividend splits in one tap.
              </p>
            </div>

            <div className="mt-12">
<SwasamMobileCarousel
 label="Structured reports"
 desktopClassName="md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
>
              {structuredReports.map((report) => (
                <article
                  key={report.title}
                  className="glass-panel-dark flex flex-col justify-between rounded-3xl p-8 transition hover:border-cyan-500/40"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-400">
                        {report.tag}
                      </span>
                      <span className="rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1 font-mono text-[11px] font-bold text-emerald-400">
                        {report.metric}
                      </span>
                    </div>
                    <h3 className="mt-4 text-xl font-bold tracking-tight text-white">
                      {report.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-400">
                      {report.description}
                    </p>
                  </div>
                </article>
              ))}

              {/* Highlighted Gradient CTA Card */}
              <article className="flex flex-col justify-between rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-cyan-950/80 via-slate-900 to-indigo-950/80 p-8 shadow-xl">
                <div>
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                    READY FOR BANK AUDIT
                  </span>
                  <h3 className="mt-4 text-2xl font-black tracking-tight text-white">
                    Need Custom Federation or Bank Reports?
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    Connect your district SHG federation or cooperative branch
                    to export consolidated multi-circle audits.
                  </p>
                </div>
                <a
                  href="#enroll"
                  className="mt-6 inline-flex items-center justify-center gap-2 rounded-2xl bg-cyan-500 px-5 py-3.5 text-sm font-black text-slate-950 transition hover:bg-cyan-400"
                >
                  <span>Request Sample Audit Pack</span>
                  <IconArrowRight className="h-4 w-4" />
                </a>
              </article>
            </SwasamMobileCarousel>
</div>
          </div>
        </section>

        {/* 4. OPERATIONAL FLOWS (#operational-flows) */}
        <SwasamOperationalFlows />

        {/* 5. INTERACTIVE SIMULATOR (#calculators) */}
        <SwasamCalculator />

        {/* 6. SYSTEM SCREENS SHOWCASE (#showcase) */}
        <SwasamServicesSection />

        {/* 7. DATA SAFETY & BANK SECURITY (#data-safety) */}
        <section id="data-safety" className="bg-[#060814] py-20 md:py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-emerald-500/20 bg-gradient-to-b from-slate-900 to-[#0c1427] p-7 shadow-2xl sm:p-12">
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-950/70 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                    <IconShield className="h-3.5 w-3.5" />
                    <span>Zero-Tamper Governance</span>
                  </span>
                  <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                    Bank-Grade Security &amp;{" "}
                    <span className="gradient-text-emerald">
                      Financial Audits
                    </span>
                  </h2>
                </div>
                <p className="max-w-md text-sm leading-relaxed text-slate-400">
                  Built to safeguard community savings with multi-bearer
                  approvals, transparent ledgers, and clean cooperative bank
                  reconciliation.
                </p>
              </div>

              <div className="mt-10">
<SwasamMobileCarousel
 label="Security and audit safeguards"
 desktopClassName="md:grid-cols-2"
>
                {safetyPillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="rounded-2xl border border-slate-800/80 bg-slate-950/60 p-6"
                  >
                    <span className="inline-block rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-emerald-400">
                      {pillar.code}
                    </span>
                    <h3 className="mt-3.5 text-lg font-bold text-white">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </SwasamMobileCarousel>
</div>
            </div>
          </div>
        </section>

        {/* 8. REVIEWS CAROUSEL (#reviews) */}
        <SwasamReviewsCarousel />

        {/* 9. FAQ ACCORDION (#faq) */}
        <SwasamFaqAccordion />
      </main>

      {/* 10. FOOTER + ONBOARDING BANNER (#enroll) */}
      <footer
        id="enroll"
        className="border-t border-slate-800/80 bg-[#03050a] pb-12 pt-16 md:pt-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Top Gradient CTA + Form Banner */}
          <div className="rounded-3xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/80 via-slate-900 to-indigo-950/80 p-6 shadow-2xl sm:p-10">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/80 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Launch Your Thrift Circle
                </span>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">
                  Bring <span className="gradient-text-neon">SWASAM</span> to
                  Your Group &amp; Bank Branch
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                  Upgrade your weekly or monthly thrift meetings with automated
                  passbooks, bank-linkage scorecards, and transparent member
                  dividends—supported by our dedicated regional onboarding desk.
                </p>
                <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs text-slate-300">
                  <span className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2">
                    Helpline: 1800-419-7927
                  </span>
                  <span className="rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-cyan-400">
                    desk@swasam.coop
                  </span>
                </div>
              </div>

              <div className="lg:col-span-6">
                <SwasamInquiryForm />
              </div>
            </div>
          </div>

          {/* 5-Column Footer Grid */}
          <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-[22%] bg-white p-1">
                  <SwasamCrest className="h-full w-full" />
                </div>
                <div>
                  <span className="block text-lg font-extrabold text-white">
                    SWASAM
                  </span>
                  <span className="block text-[9px] font-bold uppercase tracking-[0.12em] text-orange-400">
                    Cooperative &amp; Bank Ledger System
                  </span>
                </div>
              </div>
              <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
                Digital group management and cooperative bank-linkage software
                built for Self-Help Groups, thrift circles, and rural credit
                institutions.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Platform Modules
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a href="#features" className="transition hover:text-cyan-400">
                    Group Member Registry
                  </a>
                </li>
                <li>
                  <a href="#reports" className="transition hover:text-cyan-400">
                    Cash &amp; Bank Reports
                  </a>
                </li>
                <li>
                  <a
                    href="#operational-flows"
                    className="transition hover:text-cyan-400"
                  >
                    Thrift &amp; Loan Flows
                  </a>
                </li>
                <li>
                  <a
                    href="#calculators"
                    className="transition hover:text-cyan-400"
                  >
                    Yield Simulator
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Trust &amp; Governance
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>
                  <a
                    href="#data-safety"
                    className="transition hover:text-cyan-400"
                  >
                    3-Bearer Audit Lock
                  </a>
                </li>
                <li>
                  <a href="#showcase" className="transition hover:text-cyan-400">
                    Digital Passbook
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition hover:text-cyan-400">
                    Leader Testimonials
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition hover:text-cyan-400">
                    Operations FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                Support Desk
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
                <li>Mon – Sat · 9:30 AM – 6:00 PM</li>
                <li className="font-mono text-xs text-cyan-400">
                  1800-419-7927
                </li>
                <li className="font-mono text-xs text-slate-300">
                  desk@swasam.coop
                </li>
                <li className="text-xs text-slate-500">
                  Cooperative &amp; Community Support Hub
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-900 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} SWASAM Community &amp; Cooperative Bank
              Ledger Platform. All rights reserved.
            </p>
            <p className="font-mono text-[11px]">
              Sample yields &amp; passbook figures shown for demonstration
            </p>

          <Link
             href="/privacy-policy"
             className="text-xs text-slate-500 hover:text-cyan-400 transition-colors"
            >
            Privacy Policy
          </Link>

          </div>
        </div>
      </footer>
    </div>
  );
}
