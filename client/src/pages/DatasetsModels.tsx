/*
 * Datasets & Models — TruthLens AI
 * Noir Observatory: Detailed datasets and AI models documentation
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { Database, Brain, ArrowRight, ExternalLink, Zap, Layers, Eye, Cpu } from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

const datasets = [
  {
    name: "FakeNewsNet",
    type: "Text",
    size: "23,196 articles",
    description: "A large-scale news dataset with verified fake and real labels. Contains news content from multiple sources with social context data including source and social engagement information.",
    source: "Kaggle / GitHub",
    usedFor: "Fake text classification training and validation",
    year: "2020",
  },
  {
    name: "LIAR",
    type: "Text",
    size: "12,836 statements",
    description: "Political speech fact-check dataset from PolitiFact. Each statement is labeled with a 6-point truthfulness scale from 'Pants on Fire' to 'True'.",
    source: "PolitiFact / ACL Anthology",
    usedFor: "Political claim verification and truthfulness scoring",
    year: "2017",
  },
  {
    name: "CoAID",
    type: "Text",
    size: "~5,000 documents",
    description: "COVID-19 misinformation corpus containing articles from reliable and unreliable sources about the pandemic. Annotated for misinformation patterns.",
    source: "Kaggle",
    usedFor: "Health misinformation detection",
    year: "2021",
  },
  {
    name: "Fakeddit",
    type: "Text",
    size: "~1,000,000 posts",
    description: "Reddit-based fake news detection dataset with crowdsourced labels. Includes news titles, post content, and community engagement signals.",
    source: "GitHub",
    usedFor: "Social media fake news detection",
    year: "2019",
  },
  {
    name: "Open Images",
    type: "Image",
    size: "9M+ images",
    description: "Google's large-scale image recognition dataset with annotations for objects, attributes, and relationships. Used as a clean reference for image analysis.",
    source: "Google Research",
    usedFor: "Image feature extraction and reference comparison",
    year: "2018",
  },
  {
    name: "FaceForensics++",
    type: "Video",
    size: "1,000 videos",
    description: "Deepfake video manipulation dataset containing 1,000 source videos manipulated by four methods: Deepfakes, Face2Face, FaceSwap, and NeuralTextures.",
    source: "Technical University of Munich",
    usedFor: "Deepfake video detection training",
    year: "2019",
  },
  {
    name: "IFCN Source Database",
    type: "Domain",
    size: "47,000+ domains",
    description: "Curated database of news source credibility ratings compiled from IFCN registry, Ad Fontes Media, and Media Bias/Fact Check data.",
    source: "IFCN / Multiple Sources",
    usedFor: "Source credibility scoring and domain verification",
    year: "2024",
  },
  {
    name: "GossipCop",
    type: "Text",
    size: "5,400 articles",
    description: "Celebrity gossip and political news dataset with verified fake/real labels. Contains articles from GossipCop website and political news sources.",
    source: "Kaggle",
    usedFor: "Celebrity news misinformation detection",
    year: "2020",
  },
];

const models = [
  {
    name: "DistilBERT v2.1",
    task: "Fake Text Detection",
    icon: Brain,
    description: "A distilled, lightweight version of BERT fine-tuned specifically for fake news binary classification. Achieves 92.3% accuracy on FakeNewsNet while running 60% faster than full BERT.",
    architecture: "Transformer (6-layer, 66M params)",
    input: "Text up to 512 tokens",
    output: "Binary classification (Real/Fake) + confidence score",
    performance: "92.3% accuracy | 91.8% F1 | <2s inference",
    framework: "ONNX Runtime / TensorFlow.js",
  },
  {
    name: "TinyBERT",
    task: "Political Bias Detection",
    icon: Zap,
    description: "Ultra-compact transformer model (4-layer, 14.5M params) that classifies political leaning across a 5-point spectrum with explainable feature attribution maps.",
    architecture: "Transformer (4-layer, 14.5M params)",
    input: "Text up to 256 tokens",
    output: "5-point bias scale (Left to Right) + attribution scores",
    performance: "88.1% accuracy | <1s inference",
    framework: "ONNX Runtime",
  },
  {
    name: "MobileNetV3-Large",
    task: "Image Manipulation Detection",
    icon: Eye,
    description: "Mobile-optimized convolutional neural network trained to detect common image manipulation artifacts including splicing, copy-move, and inpainting traces.",
    architecture: "CNN (5.4M params)",
    input: "Images up to 10MB, 224x224 resolution",
    output: "Manipulation probability + artifact type classification",
    performance: "89.7% accuracy | <3s inference",
    framework: "TensorFlow Lite",
  },
  {
    name: "EfficientNet Lite",
    task: "Image & Frame Analysis",
    icon: Layers,
    description: "Parameter-efficient neural network used for both image artifact analysis and per-frame deepfake detection in video analysis. Excellent accuracy-to-size ratio.",
    architecture: "CNN (4.7M params, lite variant)",
    input: "Images up to 10MB | Video frames 224x224",
    output: "Manipulation score + anomaly classification",
    performance: "91.2% accuracy | <3s per frame",
    framework: "TensorFlow Lite",
  },
  {
    name: "Frame Sampling Pipeline",
    task: "Video Deepfake Detection",
    icon: Cpu,
    description: "Intelligent frame extraction system that selects 10-20 key frames from short video clips based on motion analysis, facial landmark shifts, and scene change detection.",
    architecture: "Pipeline: OpenCV + EfficientNet Lite",
    input: "Video clips 10-15 seconds, MP4/MOV/WEBM",
    output: "Deepfake probability + per-frame anomaly report",
    performance: "87.4% accuracy | <8s total processing",
    framework: "Python + ONNX Runtime",
  },
  {
    name: "Rule-Based Scoring Engine",
    task: "Source Credibility",
    icon: Database,
    description: "Hybrid rule engine combining domain database lookups, IFCN registry verification, ownership transparency checks, editorial standards assessment, and fact-checking history scoring.",
    architecture: "50-point weighted algorithm",
    input: "Domain URL string",
    output: "Credibility score (0-100) + trust flags + bias indicators",
    performance: "<1s lookup | 47K+ domain coverage",
    framework: "Node.js / PostgreSQL",
  },
];

export default function DatasetsModels() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container max-w-6xl">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-12">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Research</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">Datasets & AI Models</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-white mb-4">
              Datasets & Models
            </h1>
            <p className="text-lg text-dust-gray max-w-2xl">
              Complete documentation of all training datasets and AI models powering the TruthLens AI
              misinformation detection platform.
            </p>
          </motion.div>

          {/* Datasets Section */}
          <motion.div {...fadeInUp} className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                <Database size={20} className="text-amber" />
              </div>
              <h2 className="font-display text-2xl font-bold text-warm-white">Training Datasets</h2>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              {datasets.map((ds, i) => (
                <motion.div
                  key={ds.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.4 }}
                  className="bg-surface border border-border rounded-xl p-5 hover:border-amber/20 transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-sm text-warm-white font-semibold">{ds.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-[10px] text-amber px-2 py-0.5 rounded bg-amber/10">
                        {ds.type}
                      </span>
                      <span className="font-mono text-[10px] text-dust-gray">{ds.year}</span>
                    </div>
                  </div>
                  <p className="text-xs text-dust-gray leading-relaxed mb-3">{ds.description}</p>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-dust-gray/70">{ds.size}</span>
                    <span className="text-dust-gray">Used for: {ds.usedFor}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Models Section */}
          <motion.div {...fadeInUp} className="mb-16">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center">
                <Brain size={20} className="text-amber" />
              </div>
              <h2 className="font-display text-2xl font-bold text-warm-white">AI Models</h2>
            </div>

            <div className="space-y-4">
              {models.map((model, i) => {
                const Icon = model.icon;
                return (
                  <motion.div
                    key={model.name}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06, duration: 0.4 }}
                    className="bg-surface border border-border rounded-xl p-6 hover:border-amber/20 transition-colors"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center shrink-0 mt-1">
                        <Icon size={20} className="text-amber" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-display text-lg font-semibold text-warm-white">{model.name}</h3>
                          <span className="font-mono text-xs text-amber px-2.5 py-1 rounded bg-amber/10">
                            {model.task}
                          </span>
                        </div>
                        <p className="text-sm text-dust-gray leading-relaxed mb-4">{model.description}</p>

                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                          <div className="p-2.5 rounded-lg bg-surface-2/40">
                            <p className="text-[10px] text-dust-gray font-mono uppercase mb-1">Architecture</p>
                            <p className="text-xs text-warm-white font-medium">{model.architecture}</p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-2/40">
                            <p className="text-[10px] text-dust-gray font-mono uppercase mb-1">Input</p>
                            <p className="text-xs text-warm-white font-medium">{model.input}</p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-2/40">
                            <p className="text-[10px] text-dust-gray font-mono uppercase mb-1">Performance</p>
                            <p className="text-xs text-warm-white font-medium">{model.performance}</p>
                          </div>
                          <div className="p-2.5 rounded-lg bg-surface-2/40">
                            <p className="text-[10px] text-dust-gray font-mono uppercase mb-1">Framework</p>
                            <p className="text-xs text-warm-white font-medium">{model.framework}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Architecture Overview */}
          <motion.div {...fadeInUp} className="mb-16">
            <div className="bg-surface border border-border rounded-xl p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-warm-white mb-6 flex items-center gap-3">
                <Cpu size={24} className="text-amber" />
                Inference Architecture
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber/10 flex items-center justify-center mx-auto mb-4">
                    <Eye size={28} className="text-amber" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-warm-white mb-2">Browser Inference</h3>
                  <p className="text-sm text-dust-gray leading-relaxed">
                    Models compiled to ONNX and TensorFlow.js for client-side inference. No server GPU required —
                    runs directly in the user's browser via WebAssembly.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber/10 flex items-center justify-center mx-auto mb-4">
                    <Zap size={28} className="text-amber" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-warm-white mb-2">Serverless Edge</h3>
                  <p className="text-sm text-dust-gray leading-relaxed">
                    Vercel Edge Functions handle API routing, database queries, and result caching. Models are
                    loaded on-demand to minimize cold start latency.
                  </p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-amber/10 flex items-center justify-center mx-auto mb-4">
                    <Database size={28} className="text-amber" />
                  </div>
                  <h3 className="font-display text-base font-semibold text-warm-white mb-2">Result Storage</h3>
                  <p className="text-sm text-dust-gray leading-relaxed">
                    Analysis results stored in Vercel Postgres with Drizzle ORM. User history, feedback, and
                    saved reports persist across sessions.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div {...fadeInUp} className="text-center py-8">
            <p className="text-dust-gray mb-6">
              Interested in the technical details? Our methodology is fully documented in the About section.
            </p>
            <a
              href="/about"
              className="inline-flex items-center gap-2 px-6 py-3 bg-amber text-background rounded-lg font-semibold text-sm hover:bg-amber/90 transition-all duration-200 active:scale-95"
              style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
            >
              View Full Methodology
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
