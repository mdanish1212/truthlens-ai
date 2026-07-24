/*
 * Video Analysis — TruthLens AI
 * Noir Observatory: Upload, frame sampling analysis, deepfake detection
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Video, Upload, CheckCircle, AlertTriangle, Film, Cpu } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function VideoAnalysis() {
  const [fileName, setFileName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<null | {
    deepfake: boolean;
    confidence: number;
    framesAnalyzed: number;
    anomalies: string[];
    model: string;
    time: string;
  }>(null);

  const handleSelect = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "video/mp4,video/quicktime,video/webm";
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) setFileName(file.name);
    };
    input.click();
  };

  const handleAnalyze = () => {
    if (!fileName) return;
    setAnalyzing(true);
    setResults(null);
    setTimeout(() => {
      setAnalyzing(false);
      setResults({
        deepfake: true,
        confidence: 87,
        framesAnalyzed: 15,
        anomalies: [
          "Inconsistent facial landmarks between frames 3 and 8",
          "Audio-visual sync drift detected (47ms offset)",
          "Unnatural blinking pattern — 23% above human baseline",
          "Skin texture interpolation artifacts in jawline region",
          "Metadata mismatch: creation date doesn't match file system timestamp",
        ],
        model: "EfficientNet-Lite + Frame Sampling",
        time: "5.2s",
      });
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Video Analysis</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">EfficientNet Lite + Frame Sampling</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white">
              Fake Video Detection
            </h1>
            <p className="text-dust-gray mt-2 max-w-xl">
              Upload short video clips (10-15 seconds) for deepfake and manipulation detection.
              Our frame sampling approach analyzes 10-20 key frames for anomalies.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Upload */}
            <motion.div {...fadeInUp} className="lg:col-span-3">
              <div className="bg-surface border border-border rounded-xl p-6">
                <div className="border-2 border-dashed border-border rounded-xl p-10 text-center hover:border-amber/30 transition-colors">
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-amber/10 flex items-center justify-center">
                      <Upload size={24} className="text-amber" />
                    </div>
                    <div>
                      <p className="text-sm text-warm-white font-medium">
                        {fileName ? fileName : "Drop video clip here or click to upload"}
                      </p>
                      <p className="text-xs text-dust-gray mt-1">
                        MP4, MOV, WEBM — max 100MB, 10-15 seconds recommended
                      </p>
                    </div>
                    <button
                      onClick={handleSelect}
                      className="mt-2 px-4 py-2 bg-surface-2 border border-border rounded-lg text-sm text-dust-gray hover:text-warm-white hover:border-amber/30 transition-all"
                    >
                      Browse Files
                    </button>
                  </div>
                </div>

                {fileName && (
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-dust-gray font-mono">Video ready for frame sampling</span>
                    <button
                      onClick={handleAnalyze}
                      disabled={analyzing}
                      className="px-6 py-2.5 bg-amber text-background rounded-lg text-sm font-semibold hover:bg-amber/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
                      style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
                    >
                      {analyzing ? "Analyzing..." : "Analyze Video"}
                    </button>
                  </div>
                )}
              </div>

              {/* Frame sampling visualization */}
              <div className="mt-4 bg-surface border border-border rounded-xl p-5">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-3">Frame Sampling Pipeline</h3>
                <div className="flex items-center gap-2 mb-3">
                  {Array.from({ length: 15 }, (_, i) => (
                    <div
                      key={i}
                      className={`h-1.5 rounded-full flex-1 ${
                        i % 3 === 0 ? "bg-amber" : "bg-surface-3"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-dust-gray font-mono">
                  15 frames sampled at 1s intervals | 5 key frames selected for analysis
                </p>
              </div>

              {/* Model Info */}
              <div className="mt-4 grid grid-cols-2 gap-3">
                <div className="bg-surface border border-border rounded-xl p-4">
                  <Film size={16} className="text-amber mb-2" />
                  <p className="text-sm text-warm-white font-medium">Frame Sampling</p>
                  <p className="text-xs text-dust-gray mt-1">10-20 key frames extracted</p>
                </div>
                <div className="bg-surface border border-border rounded-xl p-4">
                  <Cpu size={16} className="text-amber mb-2" />
                  <p className="text-sm text-warm-white font-medium">EfficientNet Lite</p>
                  <p className="text-xs text-dust-gray mt-1">Per-frame classification</p>
                </div>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div {...fadeInUp} className="lg:col-span-2">
              <div className="bg-surface border border-border rounded-xl p-6">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-4">Deepfake Detection</h3>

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
                      <p className="text-sm text-dust-gray">Sampling frames...</p>
                      <p className="font-mono text-xs text-dust-gray/60 mt-1">Analyzing 15 key frames</p>
                    </motion.div>
                  ) : results ? (
                    <motion.div
                      key="results"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4"
                    >
                      {/* Status */}
                      <div className="text-center py-4">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-orange-400/10 border border-orange-400/20">
                          <AlertTriangle size={16} className="text-orange-400" />
                          <span className="text-sm font-medium text-orange-400">Manipulation Detected</span>
                        </div>
                        <p className="font-display text-2xl font-bold text-warm-white mt-4">{results.confidence}%</p>
                        <p className="text-xs text-dust-gray">Confidence Score</p>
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
                      </div>

                      {/* Anomalies */}
                      <div>
                        <p className="font-mono text-xs text-amber uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <Video size={12} />
                          Anomalies Detected
                        </p>
                        <div className="space-y-1.5">
                          {results.anomalies.map((item, i) => (
                            <div key={i} className="flex items-start gap-2 text-xs text-dust-gray">
                              <AlertTriangle size={12} className="text-orange-400 mt-0.5 shrink-0" />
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
                      <Video size={32} className="text-dust-gray/30 mb-3" />
                      <p className="text-sm text-dust-gray">Upload a video clip to detect deepfakes</p>
                      <p className="text-xs text-dust-gray/50 mt-1">10-15 seconds recommended</p>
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
