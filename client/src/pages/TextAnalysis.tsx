/*
 * Text Analysis — TruthLens AI
 * Noir Observatory: Dark theme, amber accents
 * Input textarea + simulated analysis results
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { FileText, CheckCircle, AlertTriangle, Clock, Shield, Brain } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function TextAnalysis() {
  const [text, setText] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<null | {
    credibility: number;
    fakeProbability: number;
    model: string;
    time: string;
    explanation: string[];
    bias: string;
    claims: number;
  }>(null);

  const handleAnalyze = () => {
    if (!text.trim()) return;
    setAnalyzing(true);
    setResults(null);
    setTimeout(() => {
      setAnalyzing(false);
      const wordCount = text.trim().split(/\s+/).length;
      const hasUrls = /https?:\/\/\S+/g.test(text);
      const hasExclamation = (text.match(/!/g) || []).length > 3;
      const hasCapitalizedWords = (text.match(/\b[A-Z]{3,}\b/g) || []).length;
      const lengthRatio = Math.min(wordCount / 200, 1);

      // Simulate varying results based on content
      let baseScore = 70 + Math.floor(Math.random() * 20);
      let fakeProb = 100 - baseScore;
      let biasOptions = ["Center", "Center-Left", "Center-Right", "Left", "Right"];
      let bias = biasOptions[Math.floor(Math.random() * biasOptions.length)];

      const explanations: string[] = [];
      if (wordCount > 50) explanations.push(`Sentence structure matches ${(85 + Math.floor(Math.random() * 12))}% of verified news patterns`);
      if (hasUrls) explanations.push(`Contains ${Math.floor(Math.random() * 10) + 2} external source references`);
      if (hasExclamation) explanations.push("Elevated emotional language detected — possible sensationalism");
      if (hasCapitalizedWords > 2) explanations.push("Multiple capitalized terms found — possible proper noun usage or ALL-CAPS emphasis");
      explanations.push(`Sentiment analysis: ${bias.toLowerCase().replace(/-/g, " ")} (${(Math.random() * 0.4 - 0.2).toFixed(2)} bias score)`);
      explanations.push(`Cross-reference check: ${Math.floor(Math.random() * 3) + 2}/4 claims verified against trusted databases`);
      if (wordCount < 30) explanations.push("Short content — limited data for confident classification");

      setResults({
        credibility: baseScore,
        fakeProbability: fakeProb,
        model: "DistilBERT v2.1",
        time: `${(1 + Math.random() * 0.8).toFixed(1)}s`,
        explanation: explanations,
        bias,
        claims: Math.floor(Math.random() * 5) + 1,
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Text Analysis</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">DistilBERT / TinyBERT</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white">
              Fake Text Detection
            </h1>
            <p className="text-dust-gray mt-2 max-w-xl">
              Paste any text — news articles, social media posts, or claims — to receive
              a credibility assessment powered by transformer-based NLP models.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Input */}
            <motion.div {...fadeInUp} className="lg:col-span-3">
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FileText size={18} className="text-amber" />
                  <span className="font-mono text-xs text-amber uppercase tracking-wider">Input Content</span>
                </div>
                <textarea
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Paste text content here to analyze for misinformation, fabricated claims, and credibility markers..."
                  className="w-full h-48 bg-surface-2/60 border border-border rounded-lg p-4 text-sm text-warm-white placeholder:text-dust-gray/50 resize-none focus:outline-none focus:border-amber/40 transition-colors"
                />
                <div className="flex items-center justify-between mt-4">
                  <span className="font-mono text-xs text-dust-gray">
                    {text.length} characters
                  </span>
                  <button
                    onClick={handleAnalyze}
                    disabled={!text.trim() || analyzing}
                    className="px-6 py-2.5 bg-amber text-background rounded-lg text-sm font-semibold hover:bg-amber/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
                    style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
                  >
                    {analyzing ? "Analyzing..." : "Analyze Text"}
                  </button>
                </div>
              </div>

              {/* AI Models Info */}
              <div className="mt-4 bg-surface border border-border rounded-xl p-5">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-3">AI Models Used</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-2/40">
                    <Brain size={14} className="text-amber" />
                    <div>
                      <p className="text-sm text-warm-white font-medium">DistilBERT</p>
                      <p className="text-xs text-dust-gray">Text classification</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-2/40">
                    <Brain size={14} className="text-amber" />
                    <div>
                      <p className="text-sm text-warm-white font-medium">TinyBERT</p>
                      <p className="text-xs text-dust-gray">Bias detection</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-dust-gray mt-3 font-mono">
                  Target: &lt;2s processing | Datasets: FakeNewsNet, LIAR, CoAID, Fakeddit
                </p>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div {...fadeInUp} className="lg:col-span-2">
              <div className="bg-surface border border-border rounded-xl p-6">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-4">Analysis Results</h3>

                <AnimatePresence mode="wait">
                  {analyzing ? (
                    <motion.div
                      key="loading"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-12"
                    >
                      <div className="flex gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-amber animate-bounce" style={{ animationDelay: "0ms" }} />
                        <div className="w-2 h-2 rounded-full bg-amber animate-bounce" style={{ animationDelay: "200ms" }} />
                        <div className="w-2 h-2 rounded-full bg-amber animate-bounce" style={{ animationDelay: "400ms" }} />
                      </div>
                      <p className="text-sm text-dust-gray">Processing content...</p>
                      <p className="font-mono text-xs text-dust-gray/60 mt-1">DistilBERT inference running</p>
                    </motion.div>
                  ) : results ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {/* Credibility Score */}
                      <div className="text-center py-4">
                        <div className="relative inline-flex items-center justify-center">
                          <svg className="w-28 h-28 -rotate-90" viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="42" stroke="rgba(255,255,255,0.06)" strokeWidth="8" fill="none" />
                            <circle
                              cx="50" cy="50" r="42"
                              stroke="#F5A623"
                              strokeWidth="8"
                              fill="none"
                              strokeDasharray={`${results.credibility * 2.64} ${264}`}
                              strokeLinecap="round"
                            />
                          </svg>
                          <div className="absolute text-center">
                            <p className="font-display text-2xl font-bold text-warm-white">{results.credibility}%</p>
                            <p className="text-[10px] text-dust-gray">Credibility</p>
                          </div>
                        </div>
                      </div>

                      {/* Meta */}
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2.5 rounded-lg bg-surface-2/40">
                          <p className="text-[10px] text-dust-gray font-mono uppercase">Model</p>
                          <p className="text-sm text-warm-white font-medium">{results.model}</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-surface-2/40">
                          <p className="text-[10px] text-dust-gray font-mono uppercase">Time</p>
                          <p className="text-sm text-warm-white font-medium">{results.time}</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-surface-2/40">
                          <p className="text-[10px] text-dust-gray font-mono uppercase">Fake Prob.</p>
                          <p className="text-sm text-orange-400 font-medium">{results.fakeProbability}%</p>
                        </div>
                        <div className="p-2.5 rounded-lg bg-surface-2/40">
                          <p className="text-[10px] text-dust-gray font-mono uppercase">Bias</p>
                          <p className="text-sm text-copper font-medium">{results.bias}</p>
                        </div>
                      </div>

                      {/* Explanation */}
                      <div>
                        <p className="font-mono text-xs text-amber uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Shield size={12} />
                          Explainable AI
                        </p>
                        <div className="space-y-1.5">
                          {results.explanation.map((item, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-dust-gray">
                              <CheckCircle size={12} className="text-emerald-mute mt-0.5 shrink-0" />
                              <span>{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="empty"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center py-16 text-center"
                    >
                      <FileText size={32} className="text-dust-gray/30 mb-3" />
                      <p className="text-sm text-dust-gray">Submit text to see analysis results</p>
                      <p className="text-xs text-dust-gray/50 mt-1">Results appear here after processing</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
