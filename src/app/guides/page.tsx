import Link from "next/link";
import { getAllGuides } from "@/lib/content";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "MOT Repair Guides",
  description:
    "Free guides to help UK drivers understand MOT failures, repair costs, and what to do next. Expert advice on brakes, tyres, emissions, and more.",
};

export default function GuidesIndexPage() {
  const guides = getAllGuides();

  return (
    <div className="bg-gray-50 min-h-screen py-12 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Page header */}
        <div className="mb-10">
          <nav className="text-xs text-gray-400 mb-4">
            <Link href="/" className="hover:text-[#d62b31]">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-600">MOT Guides</span>
          </nav>
          <h1 className="text-3xl md:text-4xl font-black text-[#0d1b2a] mb-3">
            MOT Repair Guides
          </h1>
          <p className="text-gray-600 max-w-2xl leading-relaxed">
            Everything you need to know about MOT failures, repairs, and costs — written for UK drivers. Browse our guides and get free quotes when you&apos;re ready.
          </p>
        </div>

        {/* Guide cards */}
        {guides.length === 0 ? (
          <p className="text-gray-500">No guides yet.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {guides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group bg-white rounded-xl p-6 shadow-sm border border-gray-100 hover:shadow-md hover:border-[#d62b31]/30 transition-all"
              >
                <span className="inline-block text-xs font-bold uppercase tracking-wide text-[#d62b31] mb-3">
                  {g.category}
                </span>
                <h2 className="font-bold text-[#0d1b2a] text-lg leading-snug group-hover:text-[#d62b31] transition-colors mb-2">
                  {g.title}
                </h2>
                <p className="text-gray-500 text-sm leading-relaxed line-clamp-2 mb-4">
                  {g.description}
                </p>
                <span className="text-xs text-[#d62b31] font-semibold">Read guide →</span>
              </Link>
            ))}
          </div>
        )}

        {/* CTA */}
        <div className="mt-14 bg-[#0d1b2a] rounded-2xl p-8 text-white text-center">
          <h2 className="text-2xl font-black mb-2">Already failed your MOT?</h2>
          <p className="text-gray-300 mb-5 text-sm">Get up to 3 free repair quotes from vetted local garages in minutes.</p>
          <Link
            href="/#get-quotes"
            className="inline-block bg-[#d62b31] hover:bg-[#b01f24] text-white font-bold px-7 py-3 rounded-lg text-sm transition-colors"
          >
            Get Free Quotes →
          </Link>
        </div>
      </div>
    </div>
  );
}
