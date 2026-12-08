"use client";

import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  IconArrowRight,
  IconBank,
  IconCheck,
  IconShield,
  IconUsers,
  IconWallet,
  SwasamCrest,
} from "../components/SwasamIcons";
import {
  adminCirclesSeed,
  adminLedgerSeed,
  adminLoanQueueSeed,
  adminOnboardingSeed,
  type AdminLedgerEntry,
  type AdminLoanRequest,
  type AdminOnboardingRequest,
  type AdminSangaCircle,
} from "../data";

type AdminTab = "circles" | "loans" | "ledger" | "onboarding";

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

const EMPTY_ONBOARDING: AdminOnboardingRequest[] = [];
let cachedOnboardingRaw: string | null | undefined;
let cachedOnboardingList: AdminOnboardingRequest[] = EMPTY_ONBOARDING;

function subscribeOnboardingStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  return () => window.removeEventListener("storage", callback);
}

function getStoredOnboardingSnapshot(): AdminOnboardingRequest[] {
  if (typeof window === "undefined") return EMPTY_ONBOARDING;
  try {
    const raw = window.localStorage.getItem("swasam_onboarding_requests");
    if (raw === cachedOnboardingRaw) return cachedOnboardingList;
    cachedOnboardingRaw = raw;
    const parsed = raw ? (JSON.parse(raw) as AdminOnboardingRequest[]) : [];
    cachedOnboardingList = Array.isArray(parsed) ? parsed : EMPTY_ONBOARDING;
  } catch {
    cachedOnboardingList = EMPTY_ONBOARDING;
  }
  return cachedOnboardingList;
}

export default function SwasamAdminPage() {
  const [activeTab, setActiveTab] = useState<AdminTab>("circles");
  const [searchQuery, setSearchQuery] = useState("");
  const [circles, setCircles] = useState<AdminSangaCircle[]>(adminCirclesSeed);
  const [loans, setLoans] = useState<AdminLoanRequest[]>(adminLoanQueueSeed);
  const [ledger, setLedger] = useState<AdminLedgerEntry[]>(adminLedgerSeed);
  const [scheduledRefs, setScheduledRefs] = useState<Record<string, boolean>>({});
  const storedRequests = useSyncExternalStore(
    subscribeOnboardingStorage,
    getStoredOnboardingSnapshot,
    () => EMPTY_ONBOARDING
  );

  const onboarding = useMemo(
    () =>
      [...storedRequests, ...adminOnboardingSeed].map((item) =>
        scheduledRefs[item.ref] ? { ...item, status: "Scheduled" as const } : item
      ),
    [storedRequests, scheduledRefs]
  );

  // Quick Add Ledger Entry Form State
  const [txCircleId, setTxCircleId] = useState("SW-408");
  const [txParticulars, setTxParticulars] = useState("");
  const [txChannel, setTxChannel] =
    useState<AdminLedgerEntry["channel"]>("UPI Sanga QR");
  const [txType, setTxType] = useState<AdminLedgerEntry["type"]>("CR");
  const [txAmount, setTxAmount] = useState("");

  const kpis = useMemo(() => {
    const totalBankBalance = circles.reduce((sum, c) => sum + c.bankBalance, 0);
    const totalMonthlyPool = circles.reduce((sum, c) => sum + c.monthlyPool, 0);
    const pendingLoans = loans.filter((l) => l.status === "Pending").length;
    const totalMembers = circles.reduce((sum, c) => sum + c.members, 0);
    return {
      totalBankBalance,
      totalMonthlyPool,
      pendingLoans,
      totalMembers,
    };
  }, [circles, loans]);

  const filteredCircles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return circles;
    return circles.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q) ||
        c.district.toLowerCase().includes(q)
    );
  }, [circles, searchQuery]);

  function toggleCircleStatus(id: string) {
    setCircles((prev) =>
      prev.map((c) =>
        c.id === id
          ? { ...c, status: c.status === "Active" ? "Audit Review" : "Active" }
          : c
      )
    );
  }

  function updateLoanStatus(id: string, nextStatus: AdminLoanRequest["status"]) {
    setLoans((prev) =>
      prev.map((loan) =>
        loan.id === id ? { ...loan, status: nextStatus } : loan
      )
    );
  }

  function markOnboardingScheduled(ref: string) {
    setScheduledRefs((prev) => ({ ...prev, [ref]: true }));
  }

  function handleAddTransaction(e: React.FormEvent) {
    e.preventDefault();
    const numericAmount = Number(txAmount);
    if (!txParticulars.trim() || !numericAmount || numericAmount <= 0) return;

    const newTx: AdminLedgerEntry = {
      id: `TX-${Math.floor(4405 + ledger.length)}`,
      date: "Today",
      circleId: txCircleId,
      particulars: txParticulars.trim(),
      channel: txChannel,
      amount: numericAmount,
      type: txType,
    };

    setLedger((prev) => [newTx, ...prev]);
    setCircles((prev) =>
      prev.map((c) =>
        c.id === txCircleId
          ? {
              ...c,
              bankBalance:
                txType === "CR"
                  ? c.bankBalance + numericAmount
                  : Math.max(0, c.bankBalance - numericAmount),
            }
          : c
      )
    );
    setTxParticulars("");
    setTxAmount("");
  }

  const tabs: { id: AdminTab; label: string; badge?: number }[] = [
    { id: "circles", label: "Sanga Circles", badge: circles.length },
    { id: "loans", label: "Loan Approvals", badge: kpis.pendingLoans },
    { id: "ledger", label: "Thrift & Bank Ledger" },
    { id: "onboarding", label: "Onboarding Desk", badge: onboarding.length },
  ];

  return (
    <div className="min-h-screen bg-[#060814] text-slate-300">
      {/* Top Admin Header */}
      <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#060814]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-[22%] bg-white p-1 shadow-md">
                <SwasamCrest className="h-full w-full" />
              </div>
              <div className="leading-tight">
                <div className="flex items-center gap-2">
                  <span className="text-base font-extrabold tracking-tight text-white">
                    SWASAM
                  </span>
                  <span className="rounded-full border border-cyan-500/30 bg-cyan-950/80 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-cyan-300">
                    Admin Console
                  </span>
                </div>
                <span className="block text-[9px] font-bold uppercase tracking-widest text-orange-400">
                  Sanga &amp; Cooperative Bank Oversight
                </span>
              </div>
            </Link>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-800 bg-slate-900/80 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:border-cyan-500/40 hover:text-cyan-300"
            >
              <span>← Landing Page</span>
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Title + Search */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
              Federation &amp; Branch Control Center
            </p>
            <h1 className="mt-1 text-2xl font-black tracking-tight text-white sm:text-4xl">
              SWASAM <span className="gradient-text-neon">Admin Operations</span>
            </h1>
          </div>

          <div className="w-full md:w-72">
            <label htmlFor="admin-search" className="sr-only">
              Search Sangas
            </label>
            <input
              id="admin-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search circle ID, name, or district..."
              className="w-full rounded-xl border border-slate-800 bg-slate-950/90 px-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-cyan-500 focus:outline-none"
            />
          </div>
        </div>

        {/* 4 KPI Cards */}
        <section className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="glass-panel-dark rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Linked Bank Corpus
              </span>
              <IconBank className="h-4 w-4 text-cyan-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-black text-white">
              {formatINR(kpis.totalBankBalance)}
            </p>
            <p className="mt-1 font-mono text-[11px] text-emerald-400">
              100% Cash-Flow Reconciled
            </p>
          </div>

          <div className="glass-panel-dark rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Monthly Thrift Pool
              </span>
              <IconWallet className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-black text-white">
              {formatINR(kpis.totalMonthlyPool)}
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              Across {kpis.totalMembers} verified members
            </p>
          </div>

          <div className="glass-panel-dark rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Pending Loan Reviews
              </span>
              <IconUsers className="h-4 w-4 text-indigo-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-black text-amber-400">
              {kpis.pendingLoans} Requests
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              Awaiting 3-Bearer OTP Sign-Off
            </p>
          </div>

          <div className="glass-panel-dark rounded-2xl p-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Audit Governance
              </span>
              <IconShield className="h-4 w-4 text-emerald-400" />
            </div>
            <p className="mt-2 font-mono text-2xl font-black text-emerald-400">
              Grade A+
            </p>
            <p className="mt-1 font-mono text-[11px] text-slate-400">
              NABARD Linkage Compliant
            </p>
          </div>
        </section>

        {/* Scrollable Mobile-Responsive Tabs */}
        <div
          className="mt-8 flex items-center gap-2 overflow-x-auto border-b border-slate-800/80 pb-3"
          role="tablist"
          aria-label="Admin workspace tabs"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-lg shadow-cyan-500/20"
                    : "border border-slate-800 bg-slate-900/70 text-slate-300 hover:border-cyan-500/40 hover:text-white"
                }`}
              >
                <span>{tab.label}</span>
                {typeof tab.badge === "number" && (
                  <span className="rounded-full bg-slate-950/60 px-2 py-0.5 font-mono text-[10px] text-cyan-300">
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* TAB 1: SANGA CIRCLES */}
        {activeTab === "circles" && (
          <section className="mt-6">
            {/* Desktop Table */}
            <div className="glass-panel-dark hidden overflow-hidden rounded-3xl md:block">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-slate-800 bg-slate-950/60 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    <tr>
                      <th className="px-6 py-4">Circle ID</th>
                      <th className="px-6 py-4">Sanga Name</th>
                      <th className="px-6 py-4">District</th>
                      <th className="px-6 py-4">Members</th>
                      <th className="px-6 py-4">Bank Balance</th>
                      <th className="px-6 py-4">Credit Limit</th>
                      <th className="px-6 py-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {filteredCircles.map((circle) => (
                      <tr
                        key={circle.id}
                        className="transition hover:bg-slate-900/40"
                      >
                        <td className="px-6 py-4 font-mono text-xs font-bold text-cyan-400">
                          #{circle.id}
                        </td>
                        <td className="px-6 py-4 font-bold text-white">
                          {circle.name}
                        </td>
                        <td className="px-6 py-4 text-slate-300">
                          {circle.district}
                        </td>
                        <td className="px-6 py-4 font-mono">
                          {circle.members}
                        </td>
                        <td className="px-6 py-4 font-mono font-bold text-emerald-400">
                          {formatINR(circle.bankBalance)}
                        </td>
                        <td className="px-6 py-4 font-mono text-slate-200">
                          {formatINR(circle.creditLine)}
                        </td>
                        <td className="px-6 py-4">
                          <button
                            type="button"
                            onClick={() => toggleCircleStatus(circle.id)}
                            className={`rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition ${
                              circle.status === "Active"
                                ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
                                : "border-amber-500/30 bg-amber-500/15 text-amber-300 hover:bg-amber-500/25"
                            }`}
                          >
                            {circle.status}
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Mobile Cards */}
            <div className="grid grid-cols-1 gap-4 md:hidden">
              {filteredCircles.map((circle) => (
                <article
                  key={circle.id}
                  className="glass-panel-dark rounded-2xl p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      #{circle.id} · {circle.district}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleCircleStatus(circle.id)}
                      className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        circle.status === "Active"
                          ? "border-emerald-500/30 bg-emerald-500/15 text-emerald-400"
                          : "border-amber-500/30 bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {circle.status}
                    </button>
                  </div>
                  <h2 className="mt-2 text-base font-bold text-white">
                    {circle.name}
                  </h2>
                  <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-3 text-xs">
                    <div>
                      <span className="text-slate-400">Bank Balance</span>
                      <p className="font-mono font-bold text-emerald-400">
                        {formatINR(circle.bankBalance)}
                      </p>
                    </div>
                    <div>
                      <span className="text-slate-400">Members / Grade</span>
                      <p className="font-mono font-bold text-white">
                        {circle.members} · {circle.grade}
                      </p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* TAB 2: LOAN APPROVALS */}
        {activeTab === "loans" && (
          <section className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {loans.map((loan) => (
              <article
                key={loan.id}
                className="glass-panel-dark flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {loan.id} · #{loan.circleId}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        loan.status === "Approved"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : loan.status === "On Hold"
                            ? "bg-rose-500/15 text-rose-400"
                            : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {loan.status}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-white">
                    {loan.memberName}
                  </h2>
                  <p className="text-xs text-slate-400">{loan.circleName}</p>
                  <p className="mt-3 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2.5 text-xs text-slate-300">
                    Purpose: {loan.purpose}
                  </p>
                  <div className="mt-4 flex items-center justify-between font-mono text-xs">
                    <span className="text-lg font-black text-white">
                      {formatINR(loan.amount)}
                    </span>
                    <span className="text-slate-400">
                      {loan.tenureMonths}m @ {loan.rateLabel}
                    </span>
                  </div>
                </div>

                <div className="mt-5 flex gap-2 border-t border-slate-800/80 pt-4">
                  <button
                    type="button"
                    onClick={() => updateLoanStatus(loan.id, "Approved")}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-emerald-500/20 px-3 py-2 text-xs font-bold text-emerald-300 transition hover:bg-emerald-500/30"
                  >
                    <IconCheck className="h-3.5 w-3.5" />
                    <span>Approve</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => updateLoanStatus(loan.id, "On Hold")}
                    className="flex-1 rounded-xl border border-slate-800 bg-slate-900 px-3 py-2 text-xs font-bold text-slate-300 transition hover:border-rose-500/40 hover:text-rose-300"
                  >
                    Hold
                  </button>
                </div>
              </article>
            ))}
          </section>
        )}

        {/* TAB 3: THRIFT & BANK LEDGER */}
        {activeTab === "ledger" && (
          <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Quick Post Entry Form */}
            <form
              onSubmit={handleAddTransaction}
              className="glass-panel-dark space-y-4 rounded-3xl p-6 lg:col-span-5"
            >
              <div>
                <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-cyan-400">
                  Post Verified Entry
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-white">
                  Record Thrift or Bank Transfer
                </h2>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="tx-circle"
                    className="block text-[11px] font-bold uppercase text-slate-400"
                  >
                    Circle
                  </label>
                  <select
                    id="tx-circle"
                    value={txCircleId}
                    onChange={(e) => setTxCircleId(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-bold text-white focus:border-cyan-500 focus:outline-none"
                  >
                    {circles.map((c) => (
                      <option key={c.id} value={c.id}>
                        #{c.id} · {c.district}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="tx-type"
                    className="block text-[11px] font-bold uppercase text-slate-400"
                  >
                    Type
                  </label>
                  <select
                    id="tx-type"
                    value={txType}
                    onChange={(e) =>
                      setTxType(e.target.value as AdminLedgerEntry["type"])
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-bold text-white focus:border-cyan-500 focus:outline-none"
                  >
                    <option value="CR">Deposit (CR +)</option>
                    <option value="DR">Disbursal (DR -)</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="tx-channel"
                  className="block text-[11px] font-bold uppercase text-slate-400"
                >
                  Channel
                </label>
                <select
                  id="tx-channel"
                  value={txChannel}
                  onChange={(e) =>
                    setTxChannel(e.target.value as AdminLedgerEntry["channel"])
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-xs font-bold text-white focus:border-cyan-500 focus:outline-none"
                >
                  <option value="UPI Sanga QR">UPI Sanga QR</option>
                  <option value="Co-op Bank NEFT">Co-op Bank NEFT</option>
                  <option value="Cash-to-Bank">Cash-to-Bank</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="tx-particulars"
                  className="block text-[11px] font-bold uppercase text-slate-400"
                >
                  Particulars *
                </label>
                <input
                  id="tx-particulars"
                  type="text"
                  required
                  value={txParticulars}
                  onChange={(e) => setTxParticulars(e.target.value)}
                  placeholder="e.g., Weekly Thrift Batch #35"
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="tx-amount"
                  className="block text-[11px] font-bold uppercase text-slate-400"
                >
                  Amount (₹) *
                </label>
                <input
                  id="tx-amount"
                  type="number"
                  required
                  min={100}
                  value={txAmount}
                  onChange={(e) => setTxAmount(e.target.value)}
                  placeholder="18000"
                  className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950 px-3.5 py-2 font-mono text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-4 py-3 text-xs font-black text-white transition hover:opacity-95"
              >
                <span>Post to Sanga Ledger</span>
                <IconArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Ledger Feed */}
            <div className="glass-panel-dark rounded-3xl p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-lg font-extrabold text-white">
                  Recent Cash &amp; Bank Entries
                </h2>
                <span className="font-mono text-xs text-emerald-400">
                  {ledger.length} Records
                </span>
              </div>
              <div className="space-y-3">
                {ledger.map((entry) => (
                  <div
                    key={entry.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800/80 bg-slate-950/75 px-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[10px] font-bold text-cyan-400">
                          {entry.id} · #{entry.circleId}
                        </span>
                        <span className="rounded bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                          {entry.channel}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-bold text-white">
                        {entry.particulars}
                      </p>
                      <p className="font-mono text-[10px] text-slate-500">
                        {entry.date} · Dual-Bearer Verified
                      </p>
                    </div>
                    <span
                      className={`font-mono text-sm font-black ${
                        entry.type === "CR"
                          ? "text-emerald-400"
                          : "text-amber-400"
                      }`}
                    >
                      {entry.type === "CR" ? "+" : "-"}
                      {formatINR(entry.amount)}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* TAB 4: ONBOARDING REQUESTS */}
        {activeTab === "onboarding" && (
          <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
            {onboarding.map((req) => (
              <article
                key={req.ref}
                className="glass-panel-dark flex flex-col justify-between rounded-3xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-cyan-400">
                      {req.ref} · {req.mode}
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${
                        req.status === "Scheduled"
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      {req.status}
                    </span>
                  </div>
                  <h2 className="mt-3 text-lg font-bold text-white">
                    {req.sangaName}
                  </h2>
                  <p className="mt-1 text-xs text-slate-300">
                    Contact: <span className="font-bold">{req.name}</span> ·{" "}
                    <span className="font-mono text-cyan-300">{req.phone}</span>
                  </p>
                  <p className="mt-1 text-xs text-slate-400">
                    District: {req.district} · Received {req.createdAt}
                  </p>
                </div>

                {req.status === "New" && (
                  <button
                    type="button"
                    onClick={() => markOnboardingScheduled(req.ref)}
                    className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-xl bg-cyan-500/15 px-4 py-2 text-xs font-bold text-cyan-300 transition hover:bg-cyan-500/25"
                  >
                    <IconCheck className="h-3.5 w-3.5" />
                    <span>Mark Onboarding Scheduled</span>
                  </button>
                )}
              </article>
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
