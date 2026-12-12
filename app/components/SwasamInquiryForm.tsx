"use client";

import { useState } from "react";
import { IconArrowRight, IconCheck } from "./SwasamIcons";

type OnboardingMode = "new-circle" | "bank-linkage" | "federation";

const modes: { id: OnboardingMode; label: string }[] = [
  { id: "new-circle", label: "Thrift Circle" },
  { id: "bank-linkage", label: "Bank Linkage" },
  { id: "federation", label: "NGO / Co-op" },
];

export function SwasamInquiryForm() {
  const [mode, setMode] = useState<OnboardingMode>("new-circle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [circleName, setCircleName] = useState("");
  const [district, setDistrict] = useState("");
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const tail = phone.replace(/\D/g, "").slice(-4) || "4080";
    const prefix =
      mode === "new-circle"
        ? "SWS-CIR"
        : mode === "bank-linkage"
          ? "SWS-BNK"
          : "SWS-FED";
    const refToken = `${prefix}-${tail}`;
    setSubmittedRef(refToken);
  }

  return (
    <div className="glass-panel-dark rounded-3xl border-cyan-500/25 p-6 shadow-2xl sm:p-8">
      {submittedRef ? (
        <div className="py-6 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/40">
            <IconCheck className="h-7 w-7" />
          </div>
          <p className="mt-4 font-mono text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">
            Onboarding Ticket · {submittedRef}
          </p>
          <h3 className="mt-2 text-2xl font-black text-white">
            SWASAM Onboarding Scheduled
          </h3>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-slate-300">
            Thank you, <span className="font-bold text-white">{name}</span>. Our
            SWASAM Cooperative &amp; Bank desk for{" "}
            <span className="font-bold text-white">{district}</span> will reach
            out on <span className="font-mono text-cyan-400">{phone}</span> with
            your circle activation walkthrough.
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmittedRef(null);
              setName("");
              setPhone("");
              setCircleName("");
              setDistrict("");
            }}
            className="mt-6 rounded-xl border border-slate-700 bg-slate-900 px-5 py-2.5 text-xs font-bold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
          >
            Register Another Group
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-cyan-400">
              Start with SWASAM
            </span>
            <h3 className="mt-1 text-2xl font-black text-white">
              Activate Your Digital Group &amp; Bank Ledger
            </h3>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {modes.map((item) => {
              const active = mode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`rounded-xl border px-3 py-2 text-xs font-bold transition ${
                    active
                      ? "border-cyan-500/60 bg-gradient-to-r from-cyan-500/20 to-indigo-600/20 text-cyan-300"
                      : "border-slate-800 bg-slate-950/70 text-slate-400 hover:border-slate-700 hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sw-name"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                Leader / Treasurer Name *
              </label>
              <input
                id="sw-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Kalaivani S."
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sw-phone"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                Mobile Number *
              </label>
              <input
                id="sw-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 98XXX XXXXX"
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="sw-circle"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                Group / Society Name
              </label>
              <input
                id="sw-circle"
                type="text"
                value={circleName}
                onChange={(e) => setCircleName(e.target.value)}
                placeholder="e.g., Thamarai SHG"
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="sw-district"
                className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
              >
                District / City *
              </label>
              <input
                id="sw-district"
                type="text"
                required
                value={district}
                onChange={(e) => setDistrict(e.target.value)}
                placeholder="e.g., Erode, Madurai"
                className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3.5 py-2.5 text-sm text-white placeholder:text-slate-600 focus:border-cyan-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-black text-white shadow-xl shadow-cyan-500/25 transition hover:opacity-95"
          >
            <span>Request SWASAM Demo &amp; Setup</span>
            <IconArrowRight className="h-4 w-4" />
          </button>
        </form>
      )}
    </div>
  );
}
