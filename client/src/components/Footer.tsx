/*
 * Footer — Noir Observatory style
 * Dark, minimal, with amber accent details
 */
import { Link } from "wouter";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-surface">
      <div className="container py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <svg viewBox="0 0 40 40" className="w-7 h-7" fill="none">
                <circle cx="20" cy="20" r="16" stroke="currentColor" strokeWidth="1.5" className="text-amber" />
                <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="1.5" className="text-amber/60" />
                <circle cx="20" cy="20" r="3" fill="#F5A623" />
                <path d="M4 20 C4 12, 10 4, 20 4" stroke="currentColor" strokeWidth="1.5" className="text-warm-white/60" fill="none" />
                <path d="M36 20 C36 28, 30 36, 20 36" stroke="currentColor" strokeWidth="1.5" className="text-warm-white/60" fill="none" />
              </svg>
              <span className="font-display text-base font-bold">
                <span className="text-warm-white">Truth</span>
                <span className="text-amber">Lens</span>
              </span>
            </div>
            <p className="text-sm text-dust-gray leading-relaxed">
              Illuminating misinformation with precision AI analysis. See through the noise.
            </p>
          </div>

          {/* Platform */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-amber mb-4">Platform</h4>
            <ul className="space-y-2.5">
              <li><Link href="/analyze/text" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Text Analysis</Link></li>
              <li><Link href="/analyze/image" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Image Detection</Link></li>
              <li><Link href="/analyze/video" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Video Analysis</Link></li>
              <li><Link href="/analyze/source" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Source Scoring</Link></li>
            </ul>
          </div>

          {/* Research */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-amber mb-4">Research</h4>
            <ul className="space-y-2.5">
              <li><Link href="/about" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Our Methodology</Link></li>
              <li><Link href="/datasets-models" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Datasets & Models</Link></li>
              <li><Link href="/dashboard" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Analytics</Link></li>
              <li><Link href="/history" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Analysis History</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-mono text-xs uppercase tracking-wider text-amber mb-4">Legal</h4>
            <ul className="space-y-2.5">
              <li><Link href="/terms" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Terms of Service</Link></li>
              <li><Link href="/privacy" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Privacy Policy</Link></li>
              <li><Link href="/ethics" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Ethics Statement</Link></li>
              <li><Link href="/about" className="text-sm text-dust-gray hover:text-warm-white transition-colors">Contact & About</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-mono text-xs text-dust-gray">
            &copy; 2026 TruthLens AI. Built for truth.
          </p>
          <p className="font-mono text-xs text-dust-gray/60">
            Powered by DistilBERT &middot; MobileNetV3 &middot; EfficientNet Lite
          </p>
        </div>
      </div>
    </footer>
  );
}
