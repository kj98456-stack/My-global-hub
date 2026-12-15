import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Calculator, BookOpen, Mail, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About My Global Hub Tools | Free Browser Calculators & Practical Guides",
  description:
    "Learn how My Global Hub Tools builds fast, privacy-first browser calculators and practical financial, creator, and document guides.",
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-12">
      <div className="max-w-4xl mx-auto space-y-10">
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>About the Platform &amp; Editorial Standards</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            About My Global Hub Tools
          </h1>
          <p className="text-slate-300 text-base leading-relaxed">
            My Global Hub Tools is an independent collection of browser-based financial calculators, creator workflow utilities, and step-by-step reference guides built to help everyday users make clearer decisions without bloated software or paywalls.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-sky-400 font-semibold">
              <Calculator className="w-5 h-5" />
              <h2>Privacy-First Browser Tools</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Our calculators and file utilities—including our Income Tax Comparator, Loan EMI &amp; Prepayment Engine, Step-Up SIP &amp; SWP Simulator, Image Compressor, and Local PDF Studio—run directly in your browser. Your numbers and files stay on your device rather than being stored on external servers.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold">
              <BookOpen className="w-5 h-5" />
              <h2>Practical, Transparent Guides</h2>
            </div>
            <p className="text-sm text-slate-300 leading-relaxed">
              Every tool is paired with plain-English walkthroughs, worked numerical examples, and frequently asked questions so you understand the formulas and trade-offs behind each estimate before making real-world decisions.
            </p>
          </div>
        </section>

        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
          <h2 className="text-xl font-bold text-white">How Our Calculators &amp; Content Are Built</h2>
          <ul className="space-y-2.5 text-sm text-slate-300 list-disc pl-5 leading-relaxed">
            <li>
              <strong className="text-white">Standard Financial &amp; Utility Formulas:</strong> Loan amortization, reducing-balance prepayment schedules, compound SIP step-ups, and tax slab comparisons follow transparent mathematical rules so you can verify every assumption.
            </li>
            <li>
              <strong className="text-white">Continuous Updates:</strong> Calculators and guides are reviewed and updated regularly to reflect current financial year rules, creator platform specs, and browser performance best practices.
            </li>
            <li>
              <strong className="text-white">Educational Purpose Only:</strong> All tools and articles on My Global Hub Tools are provided for planning and educational reference and do not constitute formal financial, tax, or legal advice.
            </li>
          </ul>
        </section>

        <section className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Mail className="w-4 h-4 text-sky-400" />
              <span>Feedback, Corrections &amp; Site Policies</span>
            </h2>
            <p className="text-sm text-slate-400">
              Spotted an issue or want to suggest a new calculator? Reach out anytime or review our site policies.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm font-medium">
            <Link
              href="/contact"
              className="px-4 py-2 rounded-xl bg-sky-500/10 border border-sky-500/30 text-sky-300 hover:border-sky-400 transition inline-flex items-center gap-1"
            >
              <span>Contact</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/privacy-policy"
              className="px-4 py-2 rounded-xl bg-slate-800 border border-slate-700 text-slate-200 hover:border-slate-500 transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/"
              className="px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:border-emerald-400 transition"
            >
              Explore Tools
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}
