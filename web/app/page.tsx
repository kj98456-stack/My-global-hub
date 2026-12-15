import fs from "fs";
import path from "path";
import matter from "gray-matter";
import Link from "next/link";
import { Sparkles, Wrench, BookOpen, ArrowRight } from "lucide-react";

function getAllPosts() {
  const postsDir = path.join(process.cwd(), "content/posts");
  if (!fs.existsSync(postsDir)) return [];
  return fs.readdirSync(postsDir).filter((f) => f.endsWith(".md")).map((filename) => {
    const slug = filename.replace(/\.md$/, "");
    const { data } = matter(fs.readFileSync(path.join(postsDir, filename), "utf8"));
    return {
      slug,
      title: String(data.title || slug),
      date: data.date ? String(data.date).slice(0, 10) : "2026-11-15",
      description: String(data.description || ""),
      category: String(data.category || "Guides"),
    };
  });
}

export default function HomePage() {
  const posts = getAllPosts();
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      <header className="border-b border-slate-800 py-4 px-6">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-white flex items-center gap-2"><Sparkles className="w-5 h-5 text-indigo-400" />Creator & Tech Hub</Link>
          <nav className="flex gap-5 text-sm text-slate-300">
            <Link href="/tools/thumbnail-previewer" className="hover:text-white">Free Tools</Link>
            <Link href="/about" className="hover:text-white">About</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 space-y-14">
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-white">Free Creator Tools & Daily Digital Growth Guides</h1>
          <p className="text-slate-400 text-base md:text-lg">Browser-based utilities and practical tutorials on AI workflows, YouTube growth, freelancing, and smart productivity.</p>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white"><Wrench className="w-5 h-5 text-indigo-400" /> Free Browser Tools (Zero Sign-Up)</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link href="/tools/thumbnail-previewer" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition space-y-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase">YouTube Tool</span>
              <h3 className="text-lg font-bold text-white">Thumbnail & Title Mobile Previewer</h3>
              <p className="text-sm text-slate-400">Test how your thumbnail and title look on mobile and desktop feeds before publishing.</p>
            </Link>
            <Link href="/tools/youtube-seo-analyzer" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition space-y-2"><span className="text-xs font-semibold text-emerald-400 uppercase">SEO Utility</span><h3 className="text-lg font-bold text-white">YouTube Title, Description & Tag Analyzer</h3><p className="text-sm text-slate-400">Check mobile title cutoff, 125-char description hook, and 500-char tag limits instantly.</p></Link><Link href="/tools/image-compressor" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition space-y-2"><span className="text-xs font-semibold text-amber-400 uppercase">Image Utility</span><h3 className="text-lg font-bold text-white">Thumbnail & Image Compressor (&lt;2MB)</h3><p className="text-sm text-slate-400">Compress PNG/JPG thumbnails locally in your browser to meet YouTube&apos;s 2MB limit.</p></Link><Link href="/tools/revenue-calculator" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-indigo-500 transition space-y-2"><span className="text-xs font-semibold text-purple-400 uppercase">Creator Finance</span><h3 className="text-lg font-bold text-white">YouTube AdSense & Sponsorship Calculator</h3><p className="text-sm text-slate-400">Calculate estimated monthly AdSense revenue (USD/INR) and brand deal rates.</p></Link>
          </div>
          <a
            href="https://pdf.myglobalhubtools.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition block"
          >
            <span className="text-xs font-semibold text-sky-400">PDF STUDIO</span>
            <h3 className="text-lg font-bold text-white mt-1">
              Private Local PDF &amp; Document Studio
            </h3>
            <p className="text-sm text-slate-400 mt-1">
              Merge, split, rotate, and convert PDFs locally in your browser with zero file uploads.
            </p>
          </a>
                      <Link href="/tools/sip-wealth-calculator" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block">
                <span className="text-xs font-semibold text-emerald-400 uppercase">Wealth &amp; SIP Simulator</span>
                <h3 className="text-lg font-bold text-white mt-1">Step-Up SIP, Inflation &amp; SWP Calculator</h3>
                <p className="text-sm text-slate-400 mt-1">Model annual SIP step-ups, real inflation value, SWP monthly income, and delay cost.</p>
              </Link>
          69 | <p className="text-sm text-slate-400 mt-1">Model ann...
70 | </Link>
71 | <Link <Link href="/tools/income-tax-calcula...
```[span_0](start_span)[span_0](end_span)

There is an extra stray `<Link ` right before `<Link href="/tools/income-tax-calculator"` on line 71, which caused `Error: Expression expected`[span_1](start_span)[span_1](end_span)!

### Exact 30-Second Fix in `web/app/page.tsx`

* Open your **GitHub** tab (`My-global-...`) and navigate to **`web/app/page.tsx`**.
* Tap the **pencil (Edit)** icon on the top right of `page.tsx`.
* Scroll down to **line 71**, where it currently reads:
  ```tsx
  <Link <Link href="/tools/income-tax-calculator" ...
  ```[span_2](start_span)[span_2](end_span)
* Delete the duplicate `<Link ` so line 71 starts cleanly with a single `<Link`:
  ```tsx
  <Link href="/tools/income-tax-calculator" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block">
    
                <Link           <Link href="/tools/income-tax-calculator" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-400/60 transition block">
            <span className="text-xs font-semibold text-emerald-400 uppercase">FY 2026–27 Tax Comparator</span>
            <h3 className="text-lg font-bold text-white mt-1">Income Tax &amp; Take-Home Salary Calculator</h3>
            <p className="text-sm text-slate-400 mt-1">Compare New vs. Old Tax Regime slabs, deductions, tax saved, and monthly take-home pay.</p>
          </Link>
                  href="/tools/emi-prepayment-calculator" className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-sky-400/60 transition block">
             <span className="text-xs font-semibold text-sky-400 uppercase">Loan &amp; Prepayment Engine</span>
             <h3 className="text-lg font-bold text-white mt-1">Smart Loan EMI &amp; Prepayment Calculator</h3>
             <p className="text-sm text-slate-400 mt-1">Calculate monthly EMI, extra monthly/yearly prepayments, interest saved, and loan years cut.</p>
           </Link>
        </section>
        <section className="space-y-4">
          <h2 className="text-xl font-bold flex items-center gap-2 text-white"><BookOpen className="w-5 h-5 text-emerald-400" /> Latest Articles & Guides</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <Link key={post.slug} href={"/blog/" + post.slug} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500 transition flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <span className="text-xs font-semibold text-emerald-400">{post.category} • {post.date}</span>
                  <h3 className="text-xl font-bold text-white leading-snug">{post.title}</h3>
                  <p className="text-sm text-slate-400 line-clamp-3">{post.description}</p>
                </div>
                <span className="text-sm font-medium text-indigo-400 inline-flex items-center gap-1">Read Full Guide <ArrowRight className="w-4 h-4" /></span>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-slate-800 py-8 px-6 text-sm text-slate-400">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p>© 2026 Creator & Tech Hub. All rights reserved.</p>
          <div className="flex gap-6">
            <Link href="/about" className="hover:text-white">About Us</Link>
            <Link href="/contact" className="hover:text-white">Contact</Link>
            <Link href="/privacy-policy" className="hover:text-white">Privacy Policy & Disclaimer</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
