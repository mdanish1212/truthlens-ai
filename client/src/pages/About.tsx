/*
 * About — TruthLens AI
 * Noir Observatory: Mission, methodology, tech stack, datasets
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Target, Brain, Database, Shield, Cpu, Users, ArrowRight } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function About() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Hero */}
          <motion.div {...fadeInUp} className="max-w-3xl mb-16">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">About</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">Mission & Methodology</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-white mb-6">
              Illuminating Misinformation<br />
              <span className="text-amber">With Precision AI</span>
            </h1>
            <p className="text-lg text-dust-gray leading-relaxed">
              TruthLens AI is a lightweight, production-ready Fake News Intelligence System designed
              to detect fake text, manipulated images, deceptive videos, source credibility issues,
              and political bias — all running on optimized AI models suitable for serverless deployment.
            </p>
          </motion.div>

          {/* Mission */}
          <section className="mb-16">
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-8">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                  <Target size={20} className="text-amber" />
                </div>
                <h2 className="font-display text-2xl font-bold text-warm-white">Our Mission</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                <p className="text-dust-gray leading-relaxed">
                  In an era where misinformation spreads faster than facts, TruthLens AI provides
                  journalists, researchers, and truth-seekers with a fast, reliable tool to verify
                  content across multiple modalities. Our platform is built for speed — under 2 seconds
                  for text, under 3 seconds for images — making real-time fact-checking possible.
                </p>
                <p className="text-dust-gray leading-relaxed">
                  We believe in transparent AI. Every analysis includes explainable results showing
                  exactly what our models detected and why. No black boxes, no opaque decisions —
                  just clear, actionable intelligence that helps you see through the noise.
                </p>
              </div>
            </motion.div>
          </section>

          {/* AI Models */}
          <section className="mb-16">
            <motion.div {...fadeInUp} className="mb-8">
              <h2 className="font-display text-2xl font-bold text-warm-white flex items-center gap-3">
                <Brain size={24} className="text-amber" />
                AI Models & Architecture
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                {
                  name: "DistilBERT / TinyBERT",
                  task: "Fake Text Detection",
                  desc: "Lightweight transformer models fine-tuned on FakeNewsNet and LIAR datasets for binary classification of fabricated text content.",
                  perf: "<2s",
                },
                {
                  name: "TinyBERT",
                  task: "Political Bias",
                  desc: "Compact political leaning classifier that maps content across a 5-point spectrum from Left to Right with explainable feature attribution.",
                  perf: "<1s",
                },
                {
                  name: "MobileNetV3 / EfficientNet Lite",
                  task: "Image Detection",
                  desc: "Vision models trained on Open Images and FaceForensics++ to detect manipulation artifacts, AI-generated content, and compositional anomalies.",
                  perf: "<3s",
                },
                {
                  name: "Frame Sampling + EfficientNet",
                  task: "Video Detection",
                  desc: "Extracts 10-20 key frames from short clips and applies per-frame classification to detect deepfakes and temporal inconsistencies.",
                  perf: "<8s",
                },
                {
                  name: "Rule-Based Scoring",
                  task: "Source Credibility",
                  desc: "Hybrid engine combining domain database lookups (47K+ sources) with IFCN registry checks, ownership transparency, and editorial standards.",
                  perf: "<1s",
                },
                {
                  name: "ONNX / TensorFlow.js",
                  task: "Inference Runtime",
                  desc: "Models compiled to ONNX format for efficient browser-side inference via TensorFlow.js, enabling serverless deployment without GPU dependency.",
                  perf: "Browser-native",
                },
              ].map((model, i) => (
                <motion.div
                  key={model.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06, duration: 0.4 }}
                  className="bg-surface border border-border rounded-xl p-5 hover:border-amber/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="font-mono text-[10px] text-amber uppercase tracking-wider">{model.task}</span>
                    <span className="font-mono text-xs text-dust-gray">{model.perf}</span>
                  </div>
                  <h3 className="font-display text-base font-semibold text-warm-white mb-2">{model.name}</h3>
                  <p className="text-sm text-dust-gray leading-relaxed">{model.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Datasets */}
          <section className="mb-16">
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-8">
              <h2 className="font-display text-2xl font-bold text-warm-white flex items-center gap-3 mb-6">
                <Database size={24} className="text-amber" />
                Training Datasets
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: "FakeNewsNet", type: "Text", desc: "News articles with verified fake/real labels" },
                  { name: "LIAR", type: "Text", desc: "Political speech fact-check dataset" },
                  { name: "CoAID", type: "Text", desc: "COVID-19 misinformation corpus" },
                  { name: "Fakeddit", type: "Text", desc: "Reddit fake news detection dataset" },
                  { name: "Open Images", type: "Image", desc: "Large-scale image recognition dataset" },
                  { name: "FaceForensics++", type: "Video", desc: "Deepfake video manipulation dataset" },
                ].map((ds) => (
                  <div key={ds.name} className="p-4 rounded-lg bg-surface-2/40 border border-border/50">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-warm-white font-medium">{ds.name}</span>
                      <span className="font-mono text-[10px] text-amber px-2 py-0.5 rounded bg-amber/10">{ds.type}</span>
                    </div>
                    <p className="text-xs text-dust-gray">{ds.desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Tech Stack */}
          <section className="mb-16">
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-8">
              <h2 className="font-display text-2xl font-bold text-warm-white flex items-center gap-3 mb-6">
                <Cpu size={24} className="text-amber" />
                Technology Stack
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { cat: "Framework", val: "Next.js 15" },
                  { cat: "Language", val: "TypeScript" },
                  { cat: "Styling", val: "Tailwind CSS" },
                  { cat: "Auth", val: "Auth.js" },
                  { cat: "Database", val: "Vercel Postgres" },
                  { cat: "ORM", val: "Drizzle / Prisma" },
                  { cat: "Charts", val: "Recharts" },
                  { cat: "Deploy", val: "Vercel" },
                ].map((t) => (
                  <div key={t.cat} className="text-center p-3 rounded-lg bg-surface-2/40">
                    <p className="font-mono text-[10px] text-dust-gray uppercase tracking-wider mb-1">{t.cat}</p>
                    <p className="text-sm text-warm-white font-semibold">{t.val}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </section>

          {/* Database Schema */}
          <section className="mb-16">
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-8">
              <h2 className="font-display text-2xl font-bold text-warm-white flex items-center gap-3 mb-6">
                <Database size={24} className="text-amber" />
                Database Schema
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-4 font-mono text-xs text-amber uppercase tracking-wider">Table</th>
                      <th className="text-left py-3 px-4 font-mono text-xs text-amber uppercase tracking-wider">Purpose</th>
                      <th className="text-left py-3 px-4 font-mono text-xs text-amber uppercase tracking-wider">Key Fields</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50">
                    <tr>
                      <td className="py-3 px-4 font-mono text-warm-white">users</td>
                      <td className="py-3 px-4 text-dust-gray">User authentication & profiles</td>
                      <td className="py-3 px-4 font-mono text-xs text-dust-gray">id, email, name, created_at</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-warm-white">analysis_history</td>
                      <td className="py-3 px-4 text-dust-gray">All analysis records</td>
                      <td className="py-3 px-4 font-mono text-xs text-dust-gray">id, user_id, type, result, timestamp</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-warm-white">sources</td>
                      <td className="py-3 px-4 text-dust-gray">Domain credibility database</td>
                      <td className="py-3 px-4 font-mono text-xs text-dust-gray">domain, trust_score, category, last_check</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-warm-white">feedback</td>
                      <td className="py-3 px-4 text-dust-gray">User corrections & reports</td>
                      <td className="py-3 px-4 font-mono text-xs text-dust-gray">id, analysis_id, feedback, status</td>
                    </tr>
                    <tr>
                      <td className="py-3 px-4 font-mono text-warm-white">saved_reports</td>
                      <td className="py-3 px-4 text-dust-gray">User-saved analysis reports</td>
                      <td className="py-3 px-4 font-mono text-xs text-dust-gray">id, user_id, title, data, created_at</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </motion.div>
          </section>

          {/* CTA */}
          <motion.div {...fadeInUp} className="text-center py-12">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-warm-white mb-4">
              Ready to Join the Fight Against Misinformation?
            </h2>
            <p className="text-dust-gray mb-6 max-w-lg mx-auto">
              Start analyzing content today and help make the internet a more truthful place.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="/dashboard"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-amber text-background rounded-lg font-semibold hover:bg-amber/90 transition-all duration-200 active:scale-95"
                style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
              >
                Get Started Free
              </a>
              <a
                href="/datasets-models"
                className="inline-flex items-center gap-2 px-8 py-3.5 border border-border rounded-lg font-medium text-sm text-warm-white hover:bg-white/5 transition-all duration-200"
              >
                View Datasets & Models
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
