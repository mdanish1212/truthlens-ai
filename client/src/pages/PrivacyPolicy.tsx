/*
 * Privacy Policy — TruthLens AI
 * Noir Observatory: Dark theme, amber accents
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Link } from "wouter";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container max-w-4xl">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Legal</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">Privacy Policy</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white mb-4">
              Privacy Policy
            </h1>
            <p className="text-sm text-dust-gray">Last updated: July 24, 2026</p>
          </motion.div>

          {/* Content */}
          <motion.div {...fadeInUp} className="space-y-8">
            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">1. Information We Collect</h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                TruthLens AI collects minimal information necessary to provide our analysis services. This includes:
              </p>
              <ul className="space-y-3 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Analysis Data:</strong> Text content, images, videos, and domain URLs submitted for analysis are temporarily processed by our AI models.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Account Information:</strong> If you create an account, we collect your email address and display name for authentication purposes.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Usage Analytics:</strong> We collect anonymous usage data including analysis counts, feature usage, and performance metrics to improve the Platform.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Technical Data:</strong> IP addresses, browser type, and device information are collected for security and anti-abuse purposes.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">2. How We Use Your Data</h2>
              <p className="text-dust-gray leading-relaxed mb-4">We use collected data for the following purposes:</p>
              <ul className="space-y-3 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span>To provide AI analysis results on submitted content (text, images, video, domains).</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span>To maintain analysis history for registered users so they can review past results.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span>To improve model accuracy through aggregated, anonymized analysis patterns.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span>To detect and prevent abuse, spam, or automated querying of the Platform.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">3. Data Retention</h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                Uploaded content (text, images, videos) is processed in real-time and not permanently stored unless
                you explicitly save an analysis report. Account data is retained as long as your account is active.
                You may request deletion of your account and associated data at any time.
              </p>
              <p className="text-dust-gray leading-relaxed">
                Anonymous usage analytics are retained for up to 12 months to support aggregate reporting and model
                improvement efforts.
              </p>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">4. Data Sharing</h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                We do not sell, rent, or trade your personal data with third parties. Data may be shared only in
                the following circumstances:
              </p>
              <ul className="space-y-3 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Service Providers:</strong> Infrastructure providers (Vercel, cloud storage) process data on our behalf under strict data processing agreements.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Legal Requirements:</strong> We may disclose data if required by law, regulation, or valid legal process.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Research:</strong> Aggregated, anonymized data may be used for academic research on misinformation detection.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">5. Your Rights</h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                You have the right to access, correct, or delete your personal data at any time. To exercise these
                rights, you may use the account settings within the Platform or contact us directly.
              </p>
              <ul className="space-y-2 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>Access your stored analysis history and account data.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>Request export of all data associated with your account.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>Request permanent deletion of your account and all associated data.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>Opt out of non-essential analytics collection.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">6. Security</h2>
              <p className="text-dust-gray leading-relaxed">
                We implement industry-standard security measures including encryption in transit (TLS), secure
                authentication, and regular security audits. Our AI models run in isolated serverless environments
                to prevent cross-contamination between user sessions.
              </p>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4">7. Contact Us</h2>
              <p className="text-dust-gray leading-relaxed">
                If you have questions about this Privacy Policy or wish to exercise your data rights, please contact
                us through the Platform or visit our Ethics Statement page.
              </p>
            </section>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
