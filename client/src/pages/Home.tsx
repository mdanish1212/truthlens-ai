/*
 * Home — TruthLens AI Landing Page
 * Noir Observatory: Dark cinematic, amber accents, serif headlines
 * Hero + Features + How It Works + Stats + CTA
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Link } from "wouter";
import { motion } from "framer-motion";
import {
  FileText,
  Image as ImageIcon,
  Video,
  Shield,
  Brain,
  Zap,
  ArrowRight,
  Eye,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.5 },
};

const staggerContainer = {
  whileInView: {},
  viewport: { once: true },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-16">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="/manus-storage/hero-bg_bad9cd63.png"
            alt=""
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        </div>

        {/* Scan line effect */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="w-full h-px bg-amber/10 animate-scan-line" />
        </div>

        <div className="container relative z-10 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left — Text */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
            >
              {/* Label */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber/10 border border-amber/20 mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-amber animate-pulse" />
                <span className="font-mono text-xs text-amber tracking-wider uppercase">AI-Powered Intelligence</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-white leading-[1.1] mb-6">
                See Through
                <br />
                the <span className="text-amber">Noise</span>
              </h1>

              <p className="text-lg text-dust-gray leading-relaxed max-w-lg mb-8">
                Detect fake text, manipulated images, and deceptive videos in seconds.
                TruthLens AI cross-references 47,000 verified sources using optimized
                AI models for real-time misinformation intelligence.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/dashboard"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-amber text-background rounded-lg font-semibold text-sm hover:bg-amber/90 transition-all duration-200 active:scale-95"
                  style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
                >
                  Start Analyzing
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg font-medium text-sm text-warm-white hover:bg-white/5 transition-all duration-200"
                >
                  Learn More
                </Link>
              </div>

              {/* Stats bar */}
              <div className="mt-10 flex flex-wrap gap-8">
                <div>
                  <p className="font-mono text-2xl font-bold text-amber">2s</p>
                  <p className="text-xs text-dust-gray mt-0.5">Text Analysis</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-amber">3s</p>
                  <p className="text-xs text-dust-gray mt-0.5">Image Detection</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-amber">&lt;1s</p>
                  <p className="text-xs text-dust-gray mt-0.5">Source Lookup</p>
                </div>
                <div>
                  <p className="font-mono text-2xl font-bold text-amber">47K+</p>
                  <p className="text-xs text-dust-gray mt-0.5">Verified Sources</p>
                </div>
              </div>
            </motion.div>

            {/* Right — Visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="hidden lg:block"
            >
              <div className="relative">
                {/* Lens glow behind */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-80 h-80 rounded-full bg-amber/5 blur-3xl" />
                </div>
                <div className="relative bg-surface/80 backdrop-blur-sm border border-border rounded-2xl p-6 shadow-2xl">
                  {/* Mock analysis card */}
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-8 h-8 rounded-lg bg-amber/10 flex items-center justify-center">
                      <Eye size={16} className="text-amber" />
                    </div>
                    <div>
                      <p className="font-mono text-xs text-amber uppercase tracking-wider">Analysis Active</p>
                      <p className="text-sm text-dust-gray">Real-time scanning in progress</p>
                    </div>
                  </div>

                  {/* Mock results */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2/60">
                      <span className="text-sm text-warm-white font-medium">Text Credibility</span>
                      <span className="font-mono text-sm text-emerald-mute">87% Authentic</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2/60">
                      <span className="text-sm text-warm-white font-medium">Source Domain</span>
                      <span className="font-mono text-sm text-amber">Verified</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2/60">
                      <span className="text-sm text-warm-white font-medium">Bias Classification</span>
                      <span className="font-mono text-sm text-copper">Slight Right</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-surface-2/60">
                      <span className="text-sm text-warm-white font-medium">Image Manipulation</span>
                      <span className="font-mono text-sm text-emerald-mute">None Detected</span>
                    </div>
                  </div>

                  {/* Progress bar */}
                  <div className="mt-5">
                    <div className="flex justify-between text-xs text-dust-gray mb-1.5">
                      <span className="font-mono">PROCESSING</span>
                      <span className="font-mono text-amber">98%</span>
                    </div>
                    <div className="h-1 rounded-full bg-surface-3 overflow-hidden">
                      <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-amber to-copper" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className="py-24 bg-surface relative">
        <div className="absolute inset-0 opacity-30">
          <img
            src="/manus-storage/feature-bg_fb003c19.png"
            alt=""
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-surface/70" />
        </div>

        <div className="container relative z-10">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-wider">Core Capabilities</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-white mt-3">
              Multi-Modal Detection Engine
            </h2>
            <p className="text-dust-gray mt-4 max-w-2xl mx-auto">
              Five specialized AI models working in concert to analyze content across
              text, images, video, and source credibility.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {[
              {
                icon: FileText,
                title: "Fake Text Detection",
                desc: "DistilBERT and TinyBERT models analyze linguistic patterns, claims, and narrative structure to identify fabricated or misleading text.",
                tag: "DistilBERT",
              },
              {
                icon: ImageIcon,
                title: "Fake Image Detection",
                desc: "MobileNetV3 and EfficientNet Lite examine pixel-level artifacts, metadata anomalies, and compositional inconsistencies in uploaded images.",
                tag: "MobileNetV3",
              },
              {
                icon: Video,
                title: "Fake Video Detection",
                desc: "Frame sampling with EfficientNet Lite analyzes 10-20 key frames from short clips to detect deepfakes and manipulated footage.",
                tag: "EfficientNet Lite",
              },
              {
                icon: Shield,
                title: "Source Credibility",
                desc: "Rule-based scoring engine cross-references domains against 47,000+ verified sources, fact-checking databases, and trust metrics.",
                tag: "47K Sources",
              },
              {
                icon: Brain,
                title: "Political Bias",
                desc: "TinyBERT classification maps content across the political spectrum, identifying left, center, and right-leaning narratives.",
                tag: "TinyBERT",
              },
              {
                icon: Zap,
                title: "Explainable AI",
                desc: "Every analysis includes detailed reasoning — feature attributions, confidence scores, and transparent decision pathways.",
                tag: "XAI",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                variants={fadeInUp}
                custom={i}
                className="group relative bg-surface-2/60 backdrop-blur-sm border border-border rounded-xl p-6 hover:border-amber/30 hover:bg-surface-3/60 transition-all duration-300"
              >
                {/* Scan line on hover */}
                <div className="absolute inset-0 rounded-xl overflow-hidden pointer-events-none">
                  <div className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-amber/20 to-transparent opacity-0 group-hover:opacity-100 animate-scan-line" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center shrink-0 group-hover:bg-amber/20 transition-colors">
                    <feature.icon size={20} className="text-amber" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-display text-lg font-semibold text-warm-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-dust-gray leading-relaxed">
                      {feature.desc}
                    </p>
                    <span className="inline-block mt-3 px-2 py-0.5 rounded bg-amber/10 font-mono text-[10px] text-amber uppercase tracking-wider">
                      {feature.tag}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== HOW IT WORKS ===== */}
      <section className="py-24 bg-background">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <span className="font-mono text-xs text-amber uppercase tracking-wider">Pipeline</span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-warm-white mt-3">
              How TruthLens Works
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Input", desc: "Upload text, image, video, or enter a source URL" },
              { step: "02", title: "Process", desc: "AI models analyze content against known datasets" },
              { step: "03", title: "Evaluate", desc: "Multi-signal scoring with confidence metrics" },
              { step: "04", title: "Report", desc: "Detailed analysis with explainable AI insights" },
            ].map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="relative"
              >
                <div className="bg-surface border border-border rounded-xl p-6 h-full">
                  <span className="font-mono text-3xl font-bold text-amber/20">{item.step}</span>
                  <h3 className="font-display text-xl font-semibold text-warm-white mt-3">{item.title}</h3>
                  <p className="text-sm text-dust-gray mt-2 leading-relaxed">{item.desc}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 z-10">
                    <ArrowRight size={16} className="text-amber/40" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TECH STACK ===== */}
      <section className="py-20 bg-surface border-y border-border">
        <div className="container">
          <motion.div {...fadeInUp} className="text-center mb-12">
            <span className="font-mono text-xs text-amber uppercase tracking-wider">Infrastructure</span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-white mt-3">
              Built for Speed & Scale
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Framework", value: "Next.js 15" },
              { label: "Language", value: "TypeScript" },
              { label: "Styling", value: "Tailwind CSS" },
              { label: "Auth", value: "Auth.js" },
              { label: "Database", value: "Vercel Postgres" },
              { label: "Storage", value: "Vercel Blob" },
              { label: "AI Runtime", value: "ONNX / TensorFlow.js" },
              { label: "Charts", value: "Recharts" },
            ].map((tech) => (
              <div
                key={tech.label}
                className="bg-surface-2/60 border border-border rounded-lg p-4 text-center hover:border-amber/20 transition-colors"
              >
                <p className="font-mono text-[10px] text-dust-gray uppercase tracking-wider mb-1">{tech.label}</p>
                <p className="font-display text-sm font-semibold text-warm-white">{tech.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img
            src="/manus-storage/hero-bg-2_f4f34367.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-background/60" />

        <motion.div
          {...fadeInUp}
          className="container relative z-10 text-center"
        >
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-white mb-6">
            Ready to Uncover the <span className="text-amber">Truth</span>?
          </h2>
          <p className="text-dust-gray max-w-xl mx-auto mb-8">
            Start analyzing content today. No signup required for basic analysis.
            Unlock full intelligence features with a free account.
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber text-background rounded-lg font-semibold hover:bg-amber/90 transition-all duration-200 active:scale-95"
            style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
          >
            Launch Dashboard
            <ArrowRight size={16} />
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
