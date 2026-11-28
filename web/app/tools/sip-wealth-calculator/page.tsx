"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";

function formatINR(value: number): string {
  if (!isFinite(value) || isNaN(value)) return "₹0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}

export default function SipWealthCalculatorPage() {
  const [monthlySip, setMonthlySip] = useState<number>(10000);
  const [lumpsum, setLumpsum] = useState<number>(50000);
  const [stepUpPercent, setStepUpPercent] = useState<number>(10);
  const [expectedReturn, setExpectedReturn] = useState<number>(12);
  const [years, setYears] = useState<number>(15);
  const [inflationRate, setInflationRate] = useState<number>(6);
  const [adjustInflation, setAdjustInflation] = useState<boolean>(true);
  const [swpWithdrawalRate, setSwpWithdrawalRate] = useState<number>(6);
  const [showAllYears, setShowAllYears] = useState<boolean>(false);

  const simulation = useMemo(() => {
    const monthlyRate = expectedReturn / 12 / 100;
    const totalMonths = years * 12;

    let balance = lumpsum;
    let totalInvested = lumpsum;
    let flatBalance = lumpsum;
    let flatInvested = lumpsum;

    const yearlyRows: Array<{
      year: number;
      monthlySipThisYear: number;
      invested: number;
      wealth: number;
      realWealth: number;
      gain: number;
    }> = [];

    for (let m = 1; m <= totalMonths; m++) {
      const yearIndex = Math.floor((m - 1) / 12);
      const currentSip = monthlySip * Math.pow(1 + stepUpPercent / 100, yearIndex);

      balance = (balance + currentSip) * (1 + monthlyRate);
      totalInvested += currentSip;

      flatBalance = (flatBalance + monthlySip) * (1 + monthlyRate);
      flatInvested += monthlySip;

      if (m % 12 === 0) {
        const yr = m / 12;
        const inflationFactor = Math.pow(1 + inflationRate / 100, yr);
        yearlyRows.push({
          year: yr,
          monthlySipThisYear: currentSip,
          invested: totalInvested,
          wealth: balance,
          realWealth: balance / inflationFactor,
          gain: balance - totalInvested,
        });
      }
    }

    // Delay cost: starting 3 years later
    const delayedMonths = Math.max(0, (years - 3) * 12);
    let delayedBalance = lumpsum;
    for (let m = 1; m <= delayedMonths; m++) {
      const yearIndex = Math.floor((m - 1) / 12);
      const currentSip = monthlySip * Math.pow(1 + stepUpPercent / 100, yearIndex);
      delayedBalance = (delayedBalance + currentSip) * (1 + monthlyRate);
    }

    const inflationMultiplier = Math.pow(1 + inflationRate / 100, years);
    const realCorpus = balance / inflationMultiplier;
    const displayCorpus = adjustInflation ? realCorpus : balance;
    const totalGain = balance - totalInvested;
    const stepUpBonus = balance - flatBalance;
    const costOf3YrDelay = years > 3 ? balance - delayedBalance : 0;

    // Sustainable Monthly SWP Income after maturity
    const monthlySwpFuture = (balance * (swpWithdrawalRate / 100)) / 12;
    const monthlySwpToday = monthlySwpFuture / inflationMultiplier;

    return {
      totalInvested,
      futureCorpus: balance,
      realCorpus,
      displayCorpus,
      totalGain,
      stepUpBonus,
      costOf3YrDelay,
      monthlySwpFuture,
      monthlySwpToday,
      yearlyRows,
    };
  }, [
    monthlySip,
    lumpsum,
    stepUpPercent,
    expectedReturn,
    years,
    inflationRate,
    adjustInflation,
    swpWithdrawalRate,
  ]);

  const downloadCsv = () => {
    const header = "Year,Monthly SIP (INR),Total Invested (INR),Future Value (INR),Today's Purchasing Power (INR)\n";
    const body = simulation.yearlyRows
      .map(
        (r) =>
          `${r.year},${Math.round(r.monthlySipThisYear)},${Math.round(r.invested)},${Math.round(
            r.wealth
          )},${Math.round(r.realWealth)}`
      )
      .join("\n");
    const blob = new Blob([header + body], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `sip-wealth-plan-${years}yrs.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const investedPct = Math.min(
    100,
    Math.round((simulation.totalInvested / Math.max(1, simulation.futureCorpus)) * 100)
  );

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              4-IN-1 WEALTH ENGINE
            </span>
            <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30">
              STEP-UP + INFLATION + SWP PENSION
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Advanced Step-Up SIP, Inflation &amp; SWP Wealth Simulator
          </h1>
          <p className="text-slate-400 max-w-3xl text-sm md:text-base">
            Go beyond basic SIP calculators. Model annual salary step-ups, adjust your corpus for
            real inflation purchasing power, calculate your monthly SWP retirement income, and see
            the exact cost of delaying your start.
          </p>
        </header>

        {/* Main Calculator Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Controls */}
          <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
            {/* Monthly SIP */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Monthly SIP Amount</label>
                <span className="font-bold text-emerald-400">
                  ₹{monthlySip.toLocaleString("en-IN")}/mo
                </span>
              </div>
              <input
                type="range"
                min={500}
                max={200000}
                step={500}
                value={monthlySip}
                onChange={(e) => setMonthlySip(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>

            {/* Initial Lumpsum */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Initial Lumpsum (Optional)</label>
                <span className="font-bold text-sky-400">
                  ₹{lumpsum.toLocaleString("en-IN")}
                </span>
              </div>
              <input
                type="range"
                min={0}
                max={2000000}
                step={10000}
                value={lumpsum}
                onChange={(e) => setLumpsum(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            {/* Annual Step Up */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Annual SIP Step-Up (%)</label>
                <span className="font-bold text-amber-400">{stepUpPercent}% / yr</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                step={1}
                value={stepUpPercent}
                onChange={(e) => setStepUpPercent(Number(e.target.value))}
                className="w-full accent-amber-400"
              />
            </div>

            {/* Expected Return */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Expected Annual Return (p.a.)</label>
                <span className="font-bold text-emerald-400">{expectedReturn}%</span>
              </div>
              <input
                type="range"
                min={6}
                max={22}
                step={0.5}
                value={expectedReturn}
                onChange={(e) => setExpectedReturn(Number(e.target.value))}
                className="w-full accent-emerald-400"
              />
            </div>

            {/* Time Horizon */}
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Investment Duration</label>
                <span className="font-bold text-white">{years} Years</span>
              </div>
              <input
                type="range"
                min={1}
                max={35}
                step={1}
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
                className="w-full accent-indigo-400"
              />
            </div>

            {/* Inflation Adjustment */}
            <div className="pt-3 border-t border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-sm font-medium text-slate-200">
                  Show Real Value in Today&apos;s Rupees (Inflation)
                </label>
                <input
                  type="checkbox"
                  checked={adjustInflation}
                  onChange={(e) => setAdjustInflation(e.target.checked)}
                  className="h-4 w-4 accent-emerald-400"
                />
              </div>
              {adjustInflation && (
                <div>
                  <div className="flex justify-between text-xs text-slate-400 mb-1">
                    <span>Expected Inflation Rate</span>
                    <span className="text-rose-400 font-semibold">{inflationRate}% / yr</span>
                  </div>
                  <input
                    type="range"
                    min={3}
                    max={10}
                    step={0.5}
                    value={inflationRate}
                    onChange={(e) => setInflationRate(Number(e.target.value))}
                    className="w-full accent-rose-400"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Right Output Dashboard */}
          <div className="lg:col-span-6 space-y-4">
            {/* Primary Hero Card */}
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 border border-emerald-500/30 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                    {adjustInflation
                      ? `Real Corpus Value (Today's Purchasing Power)`
                      : `Total Projected Maturity Corpus`}
                  </p>
                  <p className="text-3xl md:text-4xl font-extrabold text-white mt-1">
                    {formatINR(simulation.displayCorpus)}
                  </p>
                  {adjustInflation && (
                    <p className="text-xs text-slate-400 mt-1">
                      Nominal Future Value:{" "}
                      <span className="text-slate-200 font-semibold">
                        {formatINR(simulation.futureCorpus)}
                      </span>
                    </p>
                  )}
                </div>
                <button
                  onClick={downloadCsv}
                  className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-sky-300 border border-slate-700"
                >
                  Export CSV
                </button>
              </div>

              {/* Visual Progress Split */}
              <div className="space-y-1.5">
                <div className="w-full h-3 rounded-full bg-slate-800 overflow-hidden flex">
                  <div
                    style={{ width: `${investedPct}%` }}
                    className="bg-sky-400 h-full"
                    title="Total Invested"
                  />
                  <div
                    style={{ width: `${100 - investedPct}%` }}
                    className="bg-emerald-400 h-full"
                    title="Wealth Gained"
                  />
                </div>
                <div className="flex justify-between text-xs text-slate-400">
                  <span>Invested: {investedPct}%</span>
                  <span>Compounding Gain: {100 - investedPct}%</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs text-slate-400">Total Money Invested</p>
                  <p className="text-lg font-bold text-sky-300 mt-0.5">
                    {formatINR(simulation.totalInvested)}
                  </p>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs text-slate-400">Total Wealth Gained</p>
                  <p className="text-lg font-bold text-emerald-400 mt-0.5">
                    {formatINR(simulation.totalGain)}
                  </p>
                </div>
              </div>
            </div>

            {/* Step-Up Extra Wealth & SWP Monthly Income */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-xs font-semibold text-amber-400">STEP-UP ADVANTAGE</p>
                <p className="text-xl font-bold text-white mt-1">
                  +{formatINR(simulation.stepUpBonus)}
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Extra wealth created vs. keeping your SIP flat at ₹
                  {monthlySip.toLocaleString("en-IN")}/mo.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800">
                <p className="text-xs font-semibold text-purple-400">
                  SWP MONTHLY PENSION ({swpWithdrawalRate}%/YR)
                </p>
                <p className="text-xl font-bold text-white mt-1">
                  {formatINR(
                    adjustInflation ? simulation.monthlySwpToday : simulation.monthlySwpFuture
                  )}
                  <span className="text-xs font-normal text-slate-400">/mo</span>
                </p>
                <p className="text-xs text-slate-400 mt-1">
                  Estimated sustainable monthly withdrawal after Year {years}.
                </p>
              </div>
            </div>

            {/* Cost of Delay Warning */}
            {years > 3 && (
              <div className="p-4 rounded-2xl bg-rose-950/30 border border-rose-500/30 flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-semibold text-rose-400">COST OF WAITING 3 YEARS</p>
                  <p className="text-sm text-slate-300 mt-0.5">
                    Delaying this SIP plan by just 3 years shrinks your final corpus by{" "}
                    <span className="font-bold text-rose-300">
                      {formatINR(simulation.costOf3YrDelay)}
                    </span>
                    .
                  </p>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Year-by-Year Growth Schedule */}
        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white">Year-by-Year Compounding Schedule</h2>
            {simulation.yearlyRows.length > 8 && (
              <button
                onClick={() => setShowAllYears(!showAllYears)}
                className="text-xs font-semibold text-sky-400 hover:underline"
              >
                {showAllYears ? "Show Compact View" : `Show All ${years} Years`}
              </button>
            )}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                  <th className="py-2.5 pr-4">Year</th>
                  <th className="py-2.5 pr-4">Monthly SIP</th>
                  <th className="py-2.5 pr-4">Total Invested</th>
                  <th className="py-2.5 pr-4">Future Corpus</th>
                  <th className="py-2.5">Today&apos;s Value</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/70">
                {(showAllYears ? simulation.yearlyRows : simulation.yearlyRows.slice(0, 8)).map(
                  (row) => (
                    <tr key={row.year} className="hover:bg-slate-800/40">
                      <td className="py-2.5 pr-4 font-semibold text-white">Year {row.year}</td>
                      <td className="py-2.5 pr-4 text-amber-300">
                        ₹{Math.round(row.monthlySipThisYear).toLocaleString("en-IN")}
                      </td>
                      <td className="py-2.5 pr-4 text-slate-300">{formatINR(row.invested)}</td>
                      <td className="py-2.5 pr-4 font-semibold text-emerald-400">
                        {formatINR(row.wealth)}
                      </td>
                      <td className="py-2.5 text-sky-300">{formatINR(row.realWealth)}</td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* High-Value SEO Guide & FAQ Section */}
        <article className="p-6 md:p-8 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-6 text-slate-300 leading-relaxed">
          <h2 className="text-2xl font-bold text-white">
            How Step-Up SIP, Inflation Adjustment &amp; SWP Work Together
          </h2>
          <p className="text-sm md:text-base">
            Most standard SIP calculators assume your monthly investment never changes over 15 or 20
            years and ignore the impact of rising prices. In reality, your income grows every year,
            and inflation reduces what a future crore will actually buy. Combining an{" "}
            <strong className="text-white">Annual Step-Up SIP</strong> with an{" "}
            <strong className="text-white">Inflation-Adjusted Real Value</strong> view gives you an
            accurate roadmap for financial freedom.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white text-base mb-1">1. Annual Step-Up Power</h3>
              <p className="text-xs text-slate-400">
                Increasing your monthly SIP by just 10% every year as your salary grows can often
                double your final wealth compared to a flat SIP.
              </p>
            </div>
            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <h3 className="font-bold text-white text-base mb-1">2. Inflation Reality Check</h3>
              <p className="text-xs text-slate-400">
                At 6% annual inflation, ₹1 Crore after 15 years has the purchasing power of roughly
               
