"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";

function formatINR(value: number): string {
  if (!Number.isFinite(value)) return "₹0";
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";
  if (abs >= 10000000) return `${sign}₹${(abs / 10000000).toFixed(2)} Cr`;
  if (abs >= 100000) return `${sign}₹${(abs / 100000).toFixed(2)} L`;
  return `${sign}₹${Math.round(abs).toLocaleString("en-IN")}`;
}

function calcNewRegimeTax(taxableIncome: number): number {
  const income = Math.max(0, taxableIncome);
  let tax = 0;

  if (income > 400000) {
    tax += (Math.min(income, 800000) - 400000) * 0.05;
  }
  if (income > 800000) {
    tax += (Math.min(income, 1200000) - 800000) * 0.1;
  }
  if (income > 1200000) {
    tax += (Math.min(income, 1600000) - 1200000) * 0.15;
  }
  if (income > 1600000) {
    tax += (Math.min(income, 2000000) - 1600000) * 0.2;
  }
  if (income > 2000000) {
    tax += (Math.min(income, 2400000) - 2000000) * 0.25;
  }
  if (income > 2400000) {
    tax += (income - 2400000) * 0.3;
  }

  // Rebate up to ₹60,000 when taxable income <= ₹12,00,000, with marginal relief above ₹12,00,000
  if (income <= 1200000) {
    tax = Math.max(0, tax - Math.min(tax, 60000));
  } else if (income <= 1270000) {
    const excessOver12L = income - 1200000;
    const rebateAmount = Math.max(0, Math.min(60000, tax - excessOver12L));
    tax = Math.max(0, tax - rebateAmount);
  }

  // Surcharge for income above ₹50L
  let surcharge = 0;
  if (income > 5000000 && income <= 10000000) {
    surcharge = tax * 0.1;
  } else if (income > 10000000 && income <= 20000000) {
    surcharge = tax * 0.15;
  } else if (income > 20000000) {
    surcharge = tax * 0.25;
  }

  const withSurcharge = tax + surcharge;
  const cess = withSurcharge * 0.04;
  return withSurcharge + cess;
}

function calcOldRegimeTax(taxableIncome: number): number {
  const income = Math.max(0, taxableIncome);
  let tax = 0;

  if (income > 250000) {
    tax += (Math.min(income, 500000) - 250000) * 0.05;
  }
  if (income > 500000) {
    tax += (Math.min(income, 1000000) - 500000) * 0.2;
  }
  if (income > 1000000) {
    tax += (income - 1000000) * 0.3;
  }

  // Rebate up to ₹12,500 when taxable income <= ₹5,00,000
  if (income <= 500000) {
    tax = Math.max(0, tax - Math.min(tax, 12500));
  }

  let surcharge = 0;
  if (income > 5000000 && income <= 10000000) {
    surcharge = tax * 0.1;
  } else if (income > 10000000 && income <= 20000000) {
    surcharge = tax * 0.15;
  } else if (income > 20000000 && income <= 50000000) {
    surcharge = tax * 0.25;
  } else if (income > 50000000) {
    surcharge = tax * 0.37;
  }

  const withSurcharge = tax + surcharge;
  const cess = withSurcharge * 0.04;
  return withSurcharge + cess;
}

export default function IncomeTaxCalculatorPage() {
  const [grossSalary, setGrossSalary] = useState<number>(1500000);
  const [hraExemption, setHraExemption] = useState<number>(120000);
  const [sec80C, setSec80C] = useState<number>(150000);
  const [sec80D, setSec80D] = useState<number>(25000);
  const [nps80CCD1B, setNps80CCD1B] = useState<number>(50000);
  const [homeLoanInterest, setHomeLoanInterest] = useState<number>(0);

  const summary = useMemo(() => {
    const newStdDeduction = 75000;
    const newTaxable = Math.max(0, grossSalary - newStdDeduction);
    const newTax = calcNewRegimeTax(newTaxable);

    const oldStdDeduction = 50000;
    const clamped80C = Math.min(150000, Math.max(0, sec80C));
    const clamped80D = Math.min(100000, Math.max(0, sec80D));
    const clampedNps = Math.min(50000, Math.max(0, nps80CCD1B));
    const clampedHomeLoan = Math.min(200000, Math.max(0, homeLoanInterest));
    const clampedHra = Math.max(0, hraExemption);

    const oldTotalDeductions =
      oldStdDeduction + clampedHra + clamped80C + clamped80D + clampedNps + clampedHomeLoan;
    const oldTaxable = Math.max(0, grossSalary - oldTotalDeductions);
    const oldTax = calcOldRegimeTax(oldTaxable);

    const isNewBetter = newTax <= oldTax;
    const taxSavings = Math.abs(newTax - oldTax);
    const bestTax = Math.min(newTax, oldTax);
    const annualTakeHome = Math.max(0, grossSalary - bestTax);

    return {
      newStdDeduction,
      newTaxable,
      newTax,
      oldStdDeduction,
      oldTotalDeductions,
      oldTaxable,
      oldTax,
      isNewBetter,
      taxSavings,
      annualTakeHome,
      monthlyTakeHome: annualTakeHome / 12,
    };
  }, [grossSalary, hraExemption, sec80C, sec80D, nps80CCD1B, homeLoanInterest]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto space-y-10">
        <header className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              FY 2026–27 TAX COMPARATOR
            </span>
            <span className="px-2.5 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/30">
              NEW VS. OLD REGIME
            </span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Income Tax &amp; Take-Home Salary Calculator (FY 2026–27)
          </h1>
          <p className="text-slate-400 max-w-3xl text-sm md:text-base">
            Compare your tax liability and monthly take-home pay under the New Tax Regime (₹75k
            standard deduction &amp; rebate up to ₹12L taxable income) vs. the Old Tax Regime with
            HRA, 80C, 80D, NPS, and home loan deductions.
          </p>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-5">
            <div>
              <div className="flex justify-between text-sm mb-1.5">
                <label className="text-slate-300 font-medium">Annual Gross Salary</label>
                <span className="font-bold text-sky-400">{formatINR(grossSalary)}</span>
              </div>
              <input
                type="range"
                min={300000}
                max={5000000}
                step={25000}
                value={grossSalary}
                onChange={(e) => setGrossSalary(Number(e.target.value))}
                className="w-full accent-sky-400"
              />
            </div>

            <div className="pt-3 border-t border-slate-800 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Old Regime Exemptions &amp; Deductions
              </p>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label className="text-slate-300">HRA Exemption</label>
                  <span className="font-semibold text-amber-300">{formatINR(hraExemption)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={1000000}
                  step={10000}
                  value={hraExemption}
                  onChange={(e) => setHraExemption(Number(e.target.value))}
                  className="w-full accent-amber-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label className="text-slate-300">Section 80C (PPF / ELSS / LIC)</label>
                  <span className="font-semibold text-emerald-300">{formatINR(sec80C)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={150000}
                  step={5000}
                  value={sec80C}
                  onChange={(e) => setSec80C(Number(e.target.value))}
                  className="w-full accent-emerald-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label className="text-slate-300">Section 80D (Health Insurance)</label>
                  <span className="font-semibold text-indigo-300">{formatINR(sec80D)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100000}
                  step={5000}
                  value={sec80D}
                  onChange={(e) => setSec80D(Number(e.target.value))}
                  className="w-full accent-indigo-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label className="text-slate-300">Section 80CCD(1B) (NPS)</label>
                  <span className="font-semibold text-purple-300">{formatINR(nps80CCD1B)}</span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={50000}
                  step={5000}
                  value={nps80CCD1B}
                  onChange={(e) => setNps80CCD1B(Number(e.target.value))}
                  className="w-full accent-purple-400"
                />
              </div>

              <div>
                <div className="flex justify-between text-sm mb-1">
                  <label className="text-slate-300">Home Loan Interest (Sec 24b)</label>
                  <span className="font-semibold text-rose-300">
                    {formatINR(homeLoanInterest)}
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={200000}
                  step={10000}
                  value={homeLoanInterest}
                  onChange={(e) => setHomeLoanInterest(Number(e.target.value))}
                  className="w-full accent-rose-400"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-4">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border border-emerald-500/30 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                  {summary.isNewBetter ? "New Regime Saves More" : "Old Regime Saves More"}
                </span>
                <span className="text-xs text-slate-400">
                  Difference: <strong className="text-white">{formatINR(summary.taxSavings)}</strong>
                </span>
              </div>

              <div>
                <p className="text-xs uppercase text-slate-400 font-semibold">
                  Estimated Monthly Take-Home (Lower Tax Regime)
                </p>
                <p className="text-3xl md:text-4xl font-extrabold text-white mt-1">
                  {formatINR(summary.monthlyTakeHome)}
                  <span className="text-sm font-normal text-slate-400">/mo</span>
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div
                  className={`p-4 rounded-xl border ${
                    summary.isNewBetter
                      ? "bg-emerald-950/30 border-emerald-500/40"
                      : "bg-slate-950/70 border-slate-800"
                  }`}
                >
                  <p className="text-xs font-semibold text-emerald-400">NEW REGIME TAX</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {formatINR(summary.newTax)}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Taxable: {formatINR(summary.newTaxable)} (Std ded ₹75k)
                  </p>
                </div>

                <div
                  className={`p-4 rounded-xl border ${
                    !summary.isNewBetter
                      ? "bg-sky-950/30 border-sky-500/40"
                      : "bg-slate-950/70 border-slate-800"
                  }`}
                >
                  <p className="text-xs font-semibold text-sky-400">OLD REGIME TAX</p>
                  <p className="text-2xl font-bold text-white mt-1">
                    {formatINR(summary.oldTax)}
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    Taxable: {formatINR(summary.oldTaxable)} (Ded{" "}
                    {formatINR(summary.oldTotalDeductions)})
                  </p>
                </div>
              </div>
            </div>

            <article className="p-6 rounded-2xl bg-slate-900/70 border border-slate-800 space-y-3 text-slate-300 text-sm leading-relaxed">
              <h2 className="text-lg font-bold text-white">
                New vs. Old Regime Rule of Thumb
              </h2>
              <p>
                Under the New Regime for FY 2026–27, resident individuals with taxable income up
                to ₹12,00,000 pay zero slab tax after rebate (up to ₹12,75,000 gross salary with
                the ₹75,000 standard deduction). The Old Regime usually beats
                it only when your total exemptions and deductions are very high relative to your
                income.
              </p>
              <div className="flex flex-wrap gap-4 pt-1 text-xs">
                <Link href="/tools/sip-wealth-calculator" className="text-emerald-400 hover:underline">
                  SIP &amp; SWP Calculator →
                </Link>
                <Link href="/tools/emi-prepayment-calculator" className="text-sky-400 hover:underline">
                  EMI &amp; Prepayment Calculator →
                </Link>
                <Link href="/" className="text-slate-400 hover:underline">
                  ← All Tools
                </Link>
              </div>
            </article>
          </div>
        </section>
      </div>
    </main>
  );
      }
