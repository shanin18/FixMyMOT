import Link from "next/link";
import MotLookupForm from "@/components/MotLookupForm";

const HOW_IT_WORKS = [
  {
    step: "1",
    title: "Enter Your Reg Plate",
    desc: "Tell us your registration number and postcode. Takes less than 30 seconds.",
  },
  {
    step: "2",
    title: "We Match You Instantly",
    desc: "We find vetted local garages that specialise in your type of MOT failure.",
  },
  {
    step: "3",
    title: "Receive Up to 3 Free Quotes",
    desc: "Garages contact you directly with fixed-price quotes. You compare and choose.",
  },
];

const REASONS = [
  { icon: "🏆", title: "Vetted Garages Only", desc: "Every garage in our network is checked for quality, fair pricing, and customer service." },
  { icon: "⚡", title: "Fast Turnaround", desc: "Receive your first quote within 2 hours. Book same-day repairs when available." },
  { icon: "💷", title: "No Hidden Costs", desc: "Fixed-price quotes before any work starts. No surprises, no pressure." },
  { icon: "🔒", title: "No Obligation", desc: "Get quotes and compare freely. Only book if you&apos;re happy with the price." },
];

const TESTIMONIALS = [
  {
    name: "Karen T.",
    location: "Manchester",
    text: "My car failed on brakes. Fail2Fix got me 3 quotes within an hour. Saved £140 compared to my usual garage!",
    stars: 5,
  },
  {
    name: "David R.",
    location: "Birmingham",
    text: "Really easy process. The garage they matched me with was brilliant — fixed and re-tested same day.",
    stars: 5,
  },
  {
    name: "Priya M.",
    location: "London",
    text: "I had no idea what to do after failing my MOT. This site made it completely stress-free.",
    stars: 5,
  },
];

const GUIDES = [
  { slug: "mot-failure-reasons", title: "Top 10 Reasons Cars Fail Their MOT", tag: "Common Failures" },
  { slug: "cost-of-mot-repairs", title: "How Much Do MOT Repairs Cost in 2024?", tag: "Pricing Guide" },
  { slug: "mot-advisory-items", title: "MOT Advisory Items: What Do They Mean?", tag: "Advisories" },
  { slug: "mot-after-failure", title: "What To Do Immediately After Failing Your MOT", tag: "Next Steps" },
];

export default function HomePage() {
  return (
    <>
      {/* ─── Hero ─── */}
      <section className="bg-[#0d1b2a] text-white py-16 md:py-24 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-[#d62b31] text-white text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full mb-4">
              UK&apos;s #1 MOT Repair Quote Service
            </span>
            <h1 className="text-3xl md:text-5xl font-black leading-tight mb-5">
              Failed Your MOT?<br />
              <span className="text-[#d62b31]">Get Free Repair Quotes</span><br />
              From Local Garages.
            </h1>
            <p className="text-gray-300 text-lg mb-6 leading-relaxed">
              Don&apos;t overpay. We instantly match your vehicle with vetted local mechanics who compete to fix your car — completely free, no obligation.
            </p>
            <div className="flex flex-wrap gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Over 2,000 garages nationwide
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                Quotes in under 2 hours
              </span>
            </div>
          </div>

          {/* Form card */}
          <div>
            <MotLookupForm />
          </div>
        </div>
      </section>

      {/* ─── Trust bar ─── */}
      <div className="bg-[#d62b31] text-white py-3 px-4">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center md:justify-between items-center gap-3 text-sm font-medium">
          <span>✅ 100% Free Service</span>
          <span>✅ No Obligation to Book</span>
          <span>✅ Vetted UK Garages Only</span>
          <span>✅ Up to 3 Competing Quotes</span>
        </div>
      </div>

      {/* ─── How It Works ─── */}
      <section id="how-it-works" className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0d1b2a] mb-3">How Fail2Fix Works</h2>
            <p className="text-gray-600 max-w-xl mx-auto">Three simple steps from failed MOT to booked repair — in under 2 hours.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {HOW_IT_WORKS.map((item) => (
              <div key={item.step} className="bg-white rounded-xl p-7 shadow-sm border border-gray-100 text-center relative">
                <div className="w-12 h-12 rounded-full bg-[#d62b31] text-white font-black text-xl flex items-center justify-center mx-auto mb-5">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-[#0d1b2a] mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why Choose Us ─── */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0d1b2a] mb-3">Why Choose Fail2Fix?</h2>
            <p className="text-gray-600 max-w-xl mx-auto">We do the hard work so you don&apos;t have to.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {REASONS.map((r) => (
              <div key={r.title} className="bg-gray-50 rounded-xl p-6 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-4">{r.icon}</div>
                <h3 className="font-bold text-[#0d1b2a] mb-2 text-base">{r.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: r.desc }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Testimonials ─── */}
      <section className="py-16 md:py-20 px-4 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-black text-[#0d1b2a] mb-3">What Drivers Say</h2>
            <p className="text-gray-600">Real people, real savings.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <div className="flex gap-0.5 mb-3 text-[#ffc000]">
                  {"★".repeat(t.stars)}
                </div>
                <p className="text-gray-700 text-sm leading-relaxed mb-4">&ldquo;{t.text}&rdquo;</p>
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#0d1b2a] text-white flex items-center justify-center text-xs font-bold">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[#0d1b2a]">{t.name}</p>
                    <p className="text-xs text-gray-400">{t.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── MOT Guides ─── */}
      <section className="py-16 md:py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-black text-[#0d1b2a] mb-2">MOT Repair Guides</h2>
              <p className="text-gray-600">Understand your failure and know your options.</p>
            </div>
            <Link href="/guides" className="bg-[#0d1b2a] hover:bg-[#1a2e44] text-white px-5 py-2.5 rounded-lg text-sm font-semibold transition-colors whitespace-nowrap">
              View All Guides →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {GUIDES.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group bg-gray-50 hover:bg-[#0d1b2a] rounded-xl p-6 border border-gray-100 hover:border-transparent transition-all"
              >
                <span className="inline-block text-xs font-bold uppercase tracking-wide text-[#d62b31] group-hover:text-[#ffc000] mb-3 transition-colors">
                  {g.tag}
                </span>
                <h3 className="font-bold text-[#0d1b2a] group-hover:text-white text-base leading-snug transition-colors">
                  {g.title}
                </h3>
                <span className="text-xs text-gray-400 group-hover:text-gray-300 mt-3 block transition-colors">
                  Read guide →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Bottom CTA ─── */}
      <section className="bg-[#d62b31] py-14 px-4 text-white text-center">
        <h2 className="text-3xl font-black mb-3">Ready to Get Your Car Fixed?</h2>
        <p className="text-white/80 mb-7 max-w-lg mx-auto">
          Enter your reg plate now and receive up to 3 free quotes from vetted garages near you. No obligation, completely free.
        </p>
        <a
          href="#get-quotes"
          className="inline-block bg-white text-[#d62b31] font-black px-8 py-3.5 rounded-lg text-base hover:bg-gray-100 transition-colors"
        >
          Get Free Quotes Now →
        </a>
      </section>
    </>
  );
}
