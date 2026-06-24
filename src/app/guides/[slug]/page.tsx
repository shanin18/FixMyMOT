import { getGuide, getAllGuideSlugs, getAllGuides } from "@/lib/content";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllGuideSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const guide = await getGuide(slug);
  if (!guide) return {};

  return {
    title: guide.title,
    description: guide.description,
    keywords: guide.keywords,
    openGraph: {
      title: guide.title,
      description: guide.description,
      type: "article",
    },
  };
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params;
  const guide = await getGuide(slug);

  if (!guide) notFound();

  const allGuides = getAllGuides().filter((g) => g.slug !== slug).slice(0, 3);

  return (
    <div className="bg-white min-h-screen">
      {/* Article header */}
      <div className="bg-[#0d1b2a] text-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <nav className="text-xs text-gray-400 mb-4">
            <Link href="/" className="hover:text-white">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="hover:text-white">MOT Guides</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-300">{guide.title}</span>
          </nav>
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-[#ffc000] mb-3">
            {guide.category}
          </span>
          <h1 className="text-3xl md:text-4xl font-black leading-tight mb-4">{guide.title}</h1>
          <p className="text-gray-300 text-base leading-relaxed max-w-2xl">{guide.description}</p>
          <p className="text-gray-500 text-xs mt-4">
            Published: {new Date(guide.date).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
      </div>

      {/* Content + sidebar */}
      <div className="max-w-5xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Article body */}
        <article className="lg:col-span-2">
          <div
            className="prose max-w-none"
            dangerouslySetInnerHTML={{ __html: guide.contentHtml }}
          />
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          {/* Quote CTA */}
          <div className="bg-[#d62b31] text-white rounded-xl p-6">
            <h3 className="font-black text-lg mb-2">Failed your MOT?</h3>
            <p className="text-white/80 text-sm mb-4 leading-relaxed">
              Get up to 3 free repair quotes from vetted garages near you.
            </p>
            <Link
              href="/#get-quotes"
              className="block bg-white text-[#d62b31] font-bold text-center py-2.5 rounded-lg text-sm hover:bg-gray-100 transition-colors"
            >
              Get Free Quotes →
            </Link>
          </div>

          {/* Related guides */}
          {allGuides.length > 0 && (
            <div className="bg-gray-50 rounded-xl p-6">
              <h3 className="font-bold text-[#0d1b2a] mb-4 text-sm uppercase tracking-wide">Related Guides</h3>
              <ul className="space-y-3">
                {allGuides.map((g) => (
                  <li key={g.slug}>
                    <Link
                      href={`/guides/${g.slug}`}
                      className="text-sm font-medium text-[#0d1b2a] hover:text-[#d62b31] leading-snug block transition-colors"
                    >
                      {g.title} →
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </aside>
      </div>

      {/* Bottom CTA */}
      <div className="bg-gray-50 border-t border-gray-100 py-12 px-4 text-center">
        <h2 className="text-2xl font-black text-[#0d1b2a] mb-2">Ready to get your car fixed?</h2>
        <p className="text-gray-600 mb-5 text-sm">Free quotes from vetted UK garages. No obligation.</p>
        <Link
          href="/#get-quotes"
          className="inline-block bg-[#d62b31] hover:bg-[#b01f24] text-white font-bold px-8 py-3.5 rounded-lg transition-colors"
        >
          Get Free Quotes Now →
        </Link>
      </div>
    </div>
  );
}
