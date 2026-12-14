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

export default function EmiPrepaymentCalculatorPage() {
  const [loanAmount, setLoanAmount] = useState<number>(3500000);
  const [interestRate, setInterestRate] = useState<number>(8.75);
  const [tenureYears, setTenureYears] = useState<number>(20);
  const [extraMonthly, setExtraMonthly] = useState<number>(5000);
  const [annualPrepayment, setAnnualPrepayment] = useState<number>(100000);

  const result = useMemo(() => {
    const monthlyRate = interestRate / 12 / 100;
    const totalMonths = Math.max(1, tenureYears * 12);

    const baseEmi =
      monthlyRate === 0
        ? loanAmount / totalMonths
        : (loanAmount * monthlyRate * Math.pow(1 + monthlyRate, totalMonths)) /
          (Math.pow(1 + monthlyRate, totalMonths) - 1);

    const baseTotalInterest = Math.max(0, baseEmi * totalMonths - loanAmount);

    let balance = loanAmount;
    let totalInterestPaid = 0;
    let monthsTaken = 0;

    for (let m = 1; m <= totalMonths && balance > 0.01; m++) {
      monthsTaken = m;
      const interestForMonth = balance * monthlyRate;
      let principalPaid = baseEmi - interestForMonth + extraMonthly;
      if (m % 12 === 0 && annualPrepayment > 0) {
        principalPaid += annualPrepayment;
      }
      if (principalPaid > balance) {
        principalPaid = balance;
      }
      balance -= principalPaid;
      totalInterestPaid += interestForMonth;
    }

    const interestSaved = Math.max(0, baseTotalInterest - totalInterestPaid);
    const monthsSaved = Math.max(0, totalMonths - monthsTaken);

    return {
      baseEmi,
      baseTotalInterest,
      totalInterestPaid,
      interestSaved,
      savedYears: Math.floor(monthsSaved / 12),
      savedMonths: monthsSaved % 12,
    };
  }, [loanAmount, interestRate, tenureYears, extraMonthly, annualPrepayment]);

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-4xl mx-auto space-y-8">
        <header className="space-y-2">
          <h1 className="text-3xl font-extrabold text-white">
            Smart Loan EMI &amp; Prepayment Calculator
          </h1>
          <p className="text-slate-400 text-sm">
            See your monthly EMI, total interest saved, and loan tenure cut with extra payments.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Loan Amount: <strong className="text-sky-400">{formatINR(loanAmount)}</strong>
              </label>
              <input
                type="range"
                min={100000}
                max={20000000}
                step={50000}
                value={loanAmount}
                onChange={(e) => setLoanAmount(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Interest Rate (% p.a.): <strong className="text-amber-400">{interestRate}%</strong>
              </label>
              <input
                type="range"
                min={6}
                max={18}
                step={0.25}
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Tenure (Years): <strong className="text-white">{tenureYears} yrs</strong>
              </label>
              <input
                type="range"
                min={1}
                max={30}
                step={1}
                value={tenureYears}
                onChange={(e) => setTenureYears(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Extra Monthly Payment:{" "}
                <strong className="text-emerald-400">
                  +₹{extraMonthly.toLocaleString("en-IN")}/mo
                </strong>
              </label>
              <input
                type="range"
                min={0}
                max={100000}
                step={1000}
                value={extraMonthly}
                onChange={(e) => setExtraMonthly(Number(e.target.value))}
                className="w-full"
              />
            </div>

            <div>
              <label className="block text-sm text-slate-300 mb-1">
                Annual Prepayment:{" "}
                <strong className="text-purple-400">{formatINR(annualPrepayment)}/yr</strong>
              </label>
              <input
                type="range"
                min={0}
                max={2500000}
                step={25000}
                value={annualPrepayment}
                onChange={(e) => setAnnualPrepayment(Number(e.target.value))}
                className="w-full"
              />
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
            <div>
              <p className="text-xs uppercase text-sky-400 font-semibold">Monthly EMI</p>
              <p className="text-3xl font-extrabold text-white">{formatINR(result.baseEmi)}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-xs text-emerald-400 font-semibold">INTEREST SAVED</p>
              <p className="text-2xl font-bold text-white">{formatINR(result.interestSaved)}</p>
            </div>

            <div className="p-4 rounded-xl bg-slate-950 border border-slate-800">
              <p className="text-xs text-amber-400 font-semibold">TENURE REDUCED</p>
              <p className="text-2xl font-bold text-white">
                {result.savedYears}y {result.savedMonths}m
              </p>
            </div>

            <div className="text-xs text-slate-400 space-y-1">
              <p>Original Total Interest: {formatINR(result.baseTotalInterest)}</p>
              <p>Interest With Prepayment: {formatINR(result.totalInterestPaid)}</p>
            </div>

            <Link href="/" className="inline-block text-xs text-sky-400 hover:underline pt-2">
              ← Back to Home
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
