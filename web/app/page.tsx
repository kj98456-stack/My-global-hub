import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { Sparkles, Wrench, BookOpen, ArrowRight } from "lucide-react";

interface PostSummary {
  slug: string;
  title: string;
  date: string;
  description: string;
  category: string;
}

function getAllPosts(): PostSummary[] {
  const postsDir = path.join(process.cwd(), "content/posts");
  if (!fs.existsSync(postsDir)) return [];

  return fs
    .readdirSync(postsDir)
    .filter((filename) => filename.endsWith(".md"))
    .map((filename) => {
      const slug = filename.replace(/\.md$/, "");
      const { data } = matter(fs.readFileSync(path.join(postsDir, filename), "utf8"));
      return {
        slug,
        title: String(data.title || slug),
        date: data.date ? String(data.date).slice(0, 10) : "2026-12-15",
        description: String(data.description || ""),
        category: String(data.category || "Guides"),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export default function HomePage() {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="max-w-5xl mx-auto space-y-12">
        <header className="space-y-4 border-b border-slate-800 pb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-medium">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Free Browser Calculators &amp; Practical Guides</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            My Global Hub Tools
          </h1>
          <p className="text-slate-300 max-w-2xl text-base leading-relaxed">
            Fast, practical calculators and step-by-step money, creator, and document utilities designed to help you plan loans, taxes, investments, and workflows with clarity.
          </p>
        </header>

        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <Wrench className="w-5 h-5 text-sky-400" />
            <span>Interactive Calculators &amp; Utilities</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              href="/tools/image-compressor"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition block"
            >
              <span className="text-xs font-semibold text-sky-400 uppercase">Image Utility</span>
              <h3 className="text-lg font-bold text-white mt-1">
                Thumbnail &amp; Image Compressor (&lt;2MB)
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Compress PNG/JPG thumbnails locally in your browser to meet upload limits quickly.
              </p>
            </Link>

            <Link
              href="/tools/revenue-calculator"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block"
            >
              <span className="text-xs font-semibold text-emerald-400 uppercase">Creator Finance</span>
              <h3 className="text-lg font-bold text-white mt-1">
                YouTube AdSense &amp; Sponsorship Calculator
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Estimate monthly creator revenue across RPM, views, and brand sponsorship scenarios.
              </p>
            </Link>

            <Link
              href="/tools/pdf-studio"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition block"
            >
              <span className="text-xs font-semibold text-sky-400 uppercase">PDF Studio</span>
              <h3 className="text-lg font-bold text-white mt-1">
                Private Local PDF &amp; Document Studio
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Organize and work with PDF documents directly in your browser without server uploads.
              </p>
            </Link>

            <Link
              href="/tools/sip-wealth-calculator"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block"
            >
              <span className="text-xs font-semibold text-emerald-400 uppercase">
                Wealth &amp; SIP Simulator
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                Step-Up SIP, Inflation &amp; SWP Calculator
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Model annual SIP step-ups, inflation-adjusted returns, and systematic withdrawals.
              </p>
            </Link>

            <Link
              href="/tools/income-tax-calculator"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block"
            >
              <span className="text-xs font-semibold text-emerald-400 uppercase">
                FY 2026–27 Tax Comparator
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                Income Tax &amp; Take-Home Salary Calculator
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Compare New vs. Old Tax Regime slabs, deductions, tax saved, and monthly take-home pay.
              </p>
            </Link>

            <Link
              href="/tools/emi-prepayment-calculator"
              className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition block"
            >
              <span className="text-xs font-semibold text-sky-400 uppercase">
                Loan &amp; Prepayment Engine
              </span>
              <h3 className="text-lg font-bold text-white mt-1">
                Smart Loan EMI &amp; Prepayment Calculator
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                Calculate monthly EMI, extra monthly/yearly prepayments, interest saved, and loan years cut.
              </p>
            </Link>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white">
            <BookOpen className="w-5 h-5 text-emerald-400" />
            <span>Latest Guides &amp; Articles</span>
          </h2>

          {posts.length === 0 ? (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 text-slate-400 text-sm">
              New finance and utility guides are being published in <code className="text-slate-200">content/posts</code>.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block space-y-2"
                >
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="text-emerald-400 font-semibold uppercase">{post.category}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{post.title}</h3>
                  {post.description && (
                    <p className="text-sm text-slate-400 line-clamp-2">{post.description}</p>
                  )}
                  <div className="inline-flex items-center gap-1 text-xs font-medium text-sky-400 pt-1">
                    <span>Read guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
