/*
 * Ethics Statement — TruthLens AI
 * Noir Observatory: Dark theme, amber accents
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Shield, Eye, Scale, Users, AlertTriangle, BookOpen } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function EthicsStatement() {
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
              <span className="font-mono text-xs text-dust-gray">Ethics Statement</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white mb-4">
              Ethics Statement
            </h1>
            <p className="text-sm text-dust-gray">Our commitment to responsible AI development</p>
          </motion.div>

          {/* Content */}
          <motion.div {...fadeInUp} className="space-y-8">
            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <Scale size={20} className="text-amber" />
                Our Ethical Principles
              </h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                TruthLens AI is built on the fundamental belief that technology should serve truth and transparency.
                Our ethics statement outlines the principles that guide every decision we make in developing and
                deploying our misinformation detection platform.
              </p>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <Eye size={20} className="text-amber" />
                Transparency
              </h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                Every analysis result includes explainable AI insights showing exactly what our models detected and
                why. We never present AI outputs as absolute truth — results are presented with confidence scores,
                model attributions, and clear limitations.
              </p>
              <ul className="space-y-3 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>All model decisions include feature attribution explanations.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>Confidence scores are always displayed alongside results.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-mute mt-2 shrink-0" />
                  <span>We publish our model architecture and training methodology openly.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <Shield size={20} className="text-amber" />
                Non-Partisan Detection
              </h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                Our political bias detection is designed to be non-partisan. The platform identifies the position
                of content on the political spectrum without making value judgments about the content itself.
                We do not suppress, promote, or penalize any political viewpoint.
              </p>
              <p className="text-dust-gray leading-relaxed">
                Our models are trained on balanced datasets and audited regularly to ensure they do not exhibit
                systematic bias toward any political ideology or demographic group.
              </p>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <AlertTriangle size={20} className="text-amber" />
                Acknowledging Limitations
              </h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                AI systems are imperfect. We acknowledge and communicate the following limitations:
              </p>
              <ul className="space-y-3 text-dust-gray leading-relaxed">
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <span><strong className="text-warm-white">False Positives:</strong> Legitimate content may occasionally be flagged as suspicious. Users should not treat results as definitive evidence.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Evolving Tactics:</strong> Misinformation techniques evolve rapidly. Our models are updated regularly but may not catch the latest manipulation methods immediately.</span>
                </li>
                <li className="flex gap-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-orange-400 mt-2 shrink-0" />
                  <span><strong className="text-warm-white">Context Dependency:</strong> Content analysis without full context may produce inaccurate results. Satire, parody, and opinion are particularly challenging to classify.</span>
                </li>
              </ul>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <Users size={20} className="text-amber" />
                Community Responsibility
              </h2>
              <p className="text-dust-gray leading-relaxed mb-4">
                We believe that combating misinformation is a shared responsibility. TruthLens AI is designed to
                empower users — journalists, researchers, educators, and everyday citizens — with better tools
                for critical thinking and content verification.
              </p>
              <p className="text-dust-gray leading-relaxed">
                We encourage users to report false positives, suggest improvements, and contribute to the broader
                effort of media literacy education. Our feedback system allows users to flag incorrect results
                which are reviewed and used to improve model accuracy.
              </p>
            </section>

            <section className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-warm-white mb-4 flex items-center gap-3">
                <BookOpen size={20} className="text-amber" />
                Open Research
              </h2>
              <p className="text-dust-gray leading-relaxed">
                We are committed to open research and collaboration. Our methodology, datasets, and model
                architectures are documented and shared with the academic community. We welcome peer review,
                criticism, and collaboration from researchers, fact-checkers, and technology ethicists.
              </p>
            </section>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
