/*
 * Image Analysis — TruthLens AI
 * Noir Observatory: Upload area, simulated analysis, confidence metrics
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion, AnimatePresence } from "framer-motion";
import { Image as ImageIcon, Upload, CheckCircle, AlertTriangle, Camera, Layers } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

export default function ImageAnalysis() {
  const [dragOver, setDragOver] = useState(false);
  const [fileName, setFileName] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState<null | {
    manipulated: boolean;
    confidence: number;
    artifacts: string[];
    model: string;
    time: string;
  }>(null);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) setFileName(file.name);
  };

  const handleFileSelect = () => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/png,image/jpeg,image/webp";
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
        manipulated: false,
        confidence: 91,
        artifacts: [
          "No compression artifacts detected beyond normal JPEG encoding",
          "EXIF metadata intact — camera: Canon EOS R5, date: 2024-03-15",
          "Noise pattern consistent across all regions",
          "Edge analysis: no signs of splicing or compositing",
          "ELA (Error Level Analysis): uniform across image",
        ],
        model: "MobileNetV3-Large",
        time: "2.1s",
      });
    }, 2500);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Image Analysis</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">MobileNetV3 / EfficientNet Lite</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white">
              Fake Image Detection
            </h1>
            <p className="text-dust-gray mt-2 max-w-xl">
              Upload images to detect manipulation, deepfakes, and AI-generated content.
              Our models analyze pixel-level artifacts and metadata anomalies.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-5 gap-6">
            {/* Upload Area */}
            <motion.div {...fadeInUp} className="lg:col-span-3">
              <div className="bg-surface border border-border rounded-xl p-6">
                <div
                  className={`relative border-2 border-dashed rounded-xl p-10 text-center transition-all duration-300 ${
                    dragOver
                      ? "border-amber/50 bg-amber/5"
                      : "border-border hover:border-amber/30"
                  }`}
                  onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                  onDragLeave={() => setDragOver(false)}
                  onDrop={handleDrop}
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-14 h-14 rounded-xl bg-amber/10 flex items-center justify-center">
                      <Upload size={24} className="text-amber" />
                    </div>
                    <div>
                      <p className="text-sm text-warm-white font-medium">
                        {fileName ? fileName : "Drop image here or click to upload"}
                      </p>
                      <p className="text-xs text-dust-gray mt-1">
                        PNG, JPG, WEBP up to 10MB
                      </p>
                    </div>
                    <button
                      onClick={handleFileSelect}
                      className="mt-2 px-4 py-2 bg-surface-2 border border-border rounded-lg text-sm text-dust-gray hover:text-warm-white hover:border-amber/30 transition-all"
                    >
                      Browse Files
                    </button>
                  </div>
                </div>

                {fileName && (
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-dust-gray font-mono">Image ready for analysis</span>
                    <button
                      onClick={handleAnalyze}
                      disabled={analyzing}
                      className="px-6 py-2.5 bg-amber text-background rounded-lg text-sm font-semibold hover:bg-amber/90 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 active:scale-95"
                      style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
                    >
                      {analyzing ? "Analyzing..." : "Analyze Image"}
                    </button>
                  </div>
                )}
              </div>

              {/* Model Info */}
              <div className="mt-4 bg-surface border border-border rounded-xl p-5">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-3">Detection Pipeline</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-2/40">
                    <Camera size={14} className="text-amber" />
                    <div>
                      <p className="text-sm text-warm-white font-medium">MobileNetV3</p>
                      <p className="text-xs text-dust-gray">Primary classifier</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 p-2.5 rounded-lg bg-surface-2/40">
                    <Layers size={14} className="text-amber" />
                    <div>
                      <p className="text-sm text-warm-white font-medium">EfficientNet Lite</p>
                      <p className="text-xs text-dust-gray">Artifact detection</p>
                    </div>
                  </div>
                </div>
                <p className="text-xs text-dust-gray mt-3 font-mono">
                  Target: &lt;3s processing | Dataset: Open Images, FaceForensics++
                </p>
              </div>
            </motion.div>

            {/* Results */}
            <motion.div {...fadeInUp} className="lg:col-span-2">
              <div className="bg-surface border border-border rounded-xl p-6">
                <h3 className="font-mono text-xs text-amber uppercase tracking-wider mb-4">Detection Results</h3>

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
                      <p className="text-sm text-dust-gray">Scanning pixels...</p>
                      <p className="font-mono text-xs text-dust-gray/60 mt-1">ELA + metadata analysis</p>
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
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-mute/10 border border-emerald-mute/20">
                          <CheckCircle size={16} className="text-emerald-mute" />
                          <span className="text-sm font-medium text-emerald-mute">No Manipulation Detected</span>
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

                      {/* Artifacts */}
                      <div>
                        <p className="font-mono text-xs text-amber uppercase tracking-wider mb-2 flex items-center gap-1.5">
                          <ImageIcon size={12} />
                          Artifact Analysis
                        </p>
                        <div className="space-y-1.5">
                          {results.artifacts.map((item, i) => (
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
                      <ImageIcon size={32} className="text-dust-gray/30 mb-3" />
                      <p className="text-sm text-dust-gray">Upload an image to detect manipulation</p>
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
