import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#0d1b2a] text-gray-400 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-[#d62b31] rounded px-2 py-1">
                <span className="font-black text-white text-base">F2F</span>
              </div>
              <span className="font-black text-white text-lg">
                Fail<span className="text-[#d62b31]">2</span>Fix
              </span>
            </div>
            <p className="text-sm leading-relaxed">
              Connecting UK drivers with vetted local garages for fast, affordable MOT repair quotes.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link href="/#how-it-works" className="hover:text-white transition-colors">How It Works</Link></li>
              <li><Link href="/guides" className="hover:text-white transition-colors">MOT Guides</Link></li>
              <li><Link href="/#get-quotes" className="hover:text-white transition-colors">Get Free Quotes</Link></li>
            </ul>
          </div>

          {/* MOT Guides */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">MOT Help</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/guides/mot-failure-reasons" className="hover:text-white transition-colors">Common Failure Reasons</Link></li>
              <li><Link href="/guides/mot-advisory-items" className="hover:text-white transition-colors">Advisory Items Explained</Link></li>
              <li><Link href="/guides/cost-of-mot-repairs" className="hover:text-white transition-colors">Cost of MOT Repairs</Link></li>
              <li><Link href="/guides/mot-after-failure" className="hover:text-white transition-colors">What To Do After Failing</Link></li>
            </ul>
          </div>

          {/* Contact / Legal */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Legal</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link></li>
              <li><Link href="/cookie-policy" className="hover:text-white transition-colors">Cookie Policy</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <p>© {new Date().getFullYear()} Fail2Fix. All rights reserved. Registered in England & Wales.</p>
          <p>
            Fail2Fix is a lead generation service — we connect drivers with independent garages.
            We are not a garage or repair service.
          </p>
        </div>
      </div>
    </footer>
  );
}
