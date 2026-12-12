"use client";

import { useMemo, useState } from "react";
import { IconArrowRight } from "./SwasamIcons";

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
}

export function SwasamCalculator() {
  const [members, setMembers] = useState(18);
  const [monthlyThrift, setMonthlyThrift] = useState(1000);
  const [internalRateMonthly, setInternalRateMonthly] = useState(2);
  const [bankLoanAmount, setBankLoanAmount] = useState(300000);
  const [bankRateAnnual, setBankRateAnnual] = useState(9.5);

  const yields = useMemo(() => {
    const monthlyPool = members * monthlyThrift;
    const annualGroupThrift = monthlyPool * 12;

    // Estimated average internal lending utilization (~70% of annual pool active)
    const activeInternalPool = annualGroupThrift * 0.7;
    const annualInternalInterest =
      activeInternalPool * (internalRateMonthly / 100) * 12;

    // Bank linkage spread yield or net cooperative surplus
    const annualBankInterestCost = bankLoanAmount * (bankRateAnnual / 100) * 0.55;
    const grossAnnualCorpus = annualGroupThrift + annualInternalInterest;
    const netDistributableProfit = Math.max(
      annualInternalInterest - annualBankInterestCost * 0.15,
      annualInternalInterest * 0.85
    );
    const perMemberDividend = netDistributableProfit / members;
    const bankLinkageEligibility = annualGroupThrift * 4;

    return {
      monthlyPool,
      annualGroupThrift,
      annualInternalInterest,
      grossAnnualCorpus,
      netDistributableProfit,
      perMemberDividend,
      bankLinkageEligibility,
    };
  }, [members, monthlyThrift, internalRateMonthly, bankLoanAmount, bankRateAnnual]);

  return (
    <section id="calculators" className="bg-[#060814] py-20 md:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-950/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
            Interactive Yield Simulator
          </span>
          <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Test SWASAM{" "}
            <span className="gradient-text-neon">
              Profit &amp; Settlement Yields
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Adjust your group member count, monthly thrift, and internal or bank
            interest rates to preview annual group reserves and per-member
            dividends.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Sliders & Inputs (7 cols) */}
          <div className="glass-panel-dark rounded-3xl p-6 sm:p-8 lg:col-span-7">
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sw-members"
                    className="text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Total Group Members
                  </label>
                  <span className="font-mono text-base font-bold text-cyan-400">
                    {members} Members
                  </span>
                </div>
                <input
                  id="sw-members"
                  type="range"
                  min={10}
                  max={25}
                  step={1}
                  value={members}
                  onChange={(e) => setMembers(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-cyan-400"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500">
                  <span>10</span>
                  <span>25</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sw-thrift"
                    className="text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Monthly Savings per Member
                  </label>
                  <span className="font-mono text-base font-bold text-emerald-400">
                    {formatINR(monthlyThrift)}
                  </span>
                </div>
                <input
                  id="sw-thrift"
                  type="range"
                  min={500}
                  max={5000}
                  step={250}
                  value={monthlyThrift}
                  onChange={(e) => setMonthlyThrift(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-emerald-400"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500">
                  <span>₹500</span>
                  <span>₹5,000</span>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="sw-bank-loan"
                    className="text-xs font-bold uppercase tracking-wider text-slate-300"
                  >
                    Linked Cooperative Bank Loan
                  </label>
                  <span className="font-mono text-base font-bold text-indigo-400">
                    {formatINR(bankLoanAmount)}
                  </span>
                </div>
                <input
                  id="sw-bank-loan"
                  type="range"
                  min={50000}
                  max={1000000}
                  step={25000}
                  value={bankLoanAmount}
                  onChange={(e) => setBankLoanAmount(Number(e.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-indigo-400"
                />
                <div className="mt-1.5 flex justify-between font-mono text-[11px] text-slate-500">
                  <span>₹50,000</span>
                  <span>₹10,00,000</span>
                </div>
              </div>

              {/* 3-Col Number Controls */}
              <div className="grid grid-cols-1 gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-3">
                <div>
                  <label
                    htmlFor="sw-internal-rate"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Internal Loan Rate (%/mo)
                  </label>
                  <input
                    id="sw-internal-rate"
                    type="number"
                    min={0.5}
                    max={3}
                    step={0.25}
                    value={internalRateMonthly}
                    onChange={(e) =>
                      setInternalRateMonthly(
                        Math.max(0.5, Math.min(3, Number(e.target.value) || 0.5))
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 font-mono text-sm font-bold text-white focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="sw-bank-rate"
                    className="block text-[11px] font-bold uppercase tracking-wider text-slate-400"
                  >
                    Bank Rate (% p.a.)
                  </label>
                  <input
                    id="sw-bank-rate"
                    type="number"
                    min={6}
                    max={16}
                    step={0.5}
                    value={bankRateAnnual}
                    onChange={(e) =>
                      setBankRateAnnual(
                        Math.max(6, Math.min(16, Number(e.target.value) || 6))
                      )
                    }
                    className="mt-1.5 w-full rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 font-mono text-sm font-bold text-white focus:border-cyan-500 focus:outline-none"
                  />
                </div>

                <div>
                  <span className="block text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    Monthly Pool
                  </span>
                  <div className="mt-1.5 rounded-xl border border-slate-800 bg-slate-950/80 px-3 py-2 font-mono text-sm font-bold text-emerald-400">
                    {formatINR(yields.monthlyPool)}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Output Card (5 cols) */}
          <div className="glass-panel-dark flex flex-col justify-between rounded-3xl border-cyan-500/30 p-6 glow-cyan-lg sm:p-8 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-cyan-400">
                  Projected Annual Ledger
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold text-emerald-400">
                  LIVE ESTIMATE
                </span>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                <p className="text-xs text-slate-400">Annual Group Thrift Pooled</p>
                <p className="mt-1 font-mono text-2xl font-black text-white">
                  {formatINR(yields.annualGroupThrift)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-[11px] text-slate-400">Interest Surplus</p>
                  <p className="mt-1 font-mono text-lg font-bold text-cyan-400">
                    +{formatINR(yields.annualInternalInterest)}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-4">
                  <p className="text-[11px] text-slate-400">4x Bank Limit</p>
                  <p className="mt-1 font-mono text-lg font-bold text-indigo-400">
                    {formatINR(yields.bankLinkageEligibility)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl border border-cyan-500/30 bg-gradient-to-r from-cyan-950/80 via-slate-900 to-indigo-950/80 p-5">
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                  Estimated Per-Member Year-End Dividend
                </p>
                <p className="mt-1 font-mono text-3xl font-black gradient-text-emerald">
                  +{formatINR(yields.perMemberDividend)}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  Net group profit {formatINR(yields.netDistributableProfit)} split across {members} members
                </p>
              </div>
            </div>

            <a
              href="#enroll"
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-cyan-500 via-indigo-600 to-purple-600 px-6 py-3.5 text-sm font-black text-white shadow-lg shadow-cyan-500/20 transition hover:opacity-95"
            >
              <span>Configure This Group on SWASAM</span>
              <IconArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
