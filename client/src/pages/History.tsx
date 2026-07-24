/*
 * History — TruthLens AI Analysis History
 * Noir Observatory: Timeline view, filterable, search history
 */
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { FileText, Image as ImageIcon, Video, Shield, Search, Filter, Clock, Download } from "lucide-react";
import { useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

const historyItems = [
  {
    id: 1,
    type: "Text" as const,
    title: "Breaking: Government Announces New Policy",
    source: "social-media-post",
    result: "Fake",
    confidence: 89,
    time: "2 hours ago",
    model: "DistilBERT",
  },
  {
    id: 2,
    type: "Image" as const,
    title: "news-photo-celebrity.jpg",
    source: "uploaded-image",
    result: "Manipulated",
    confidence: 76,
    time: "4 hours ago",
    model: "MobileNetV3",
  },
  {
    id: 3,
    type: "Source" as const,
    title: "bbc.com",
    source: "domain-lookup",
    result: "Verified",
    confidence: 95,
    time: "6 hours ago",
    model: "Rule-Based",
  },
  {
    id: 4,
    type: "Video" as const,
    title: "interview_clip_2024.mp4",
    source: "uploaded-video",
    result: "Authentic",
    confidence: 91,
    time: "8 hours ago",
    model: "EfficientNet Lite",
  },
  {
    id: 5,
    type: "Text" as const,
    title: "Editorial: Climate Change Report Analysis",
    source: "article-text",
    result: "Authentic",
    confidence: 94,
    time: "12 hours ago",
    model: "DistilBERT",
  },
  {
    id: 6,
    type: "Source" as const,
    title: "infowars.com",
    source: "domain-lookup",
    result: "Low Trust",
    confidence: 82,
    time: "1 day ago",
    model: "Rule-Based",
  },
  {
    id: 7,
    type: "Image" as const,
    title: "generated-artwork.png",
    source: "uploaded-image",
    result: "AI-Generated",
    confidence: 97,
    time: "1 day ago",
    model: "EfficientNet Lite",
  },
  {
    id: 8,
    type: "Text" as const,
    title: "Viral claim about election results",
    source: "social-media-post",
    result: "Fake",
    confidence: 92,
    time: "2 days ago",
    model: "TinyBERT",
  },
];

const typeIcons = {
  Text: FileText,
  Image: ImageIcon,
  Video: Video,
  Source: Shield,
};

const resultColors: Record<string, string> = {
  Fake: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  Manipulated: "text-orange-400 bg-orange-400/10 border-orange-400/20",
  "AI-Generated": "text-orange-400 bg-orange-400/10 border-orange-400/20",
  "Low Trust": "text-orange-400 bg-orange-400/10 border-orange-400/20",
  Verified: "text-emerald-mute bg-emerald-mute/10 border-emerald-mute/20",
  Authentic: "text-emerald-mute bg-emerald-mute/10 border-emerald-mute/20",
};

export default function History() {
  const [filter, setFilter] = useState<string>("All");
  const [search, setSearch] = useState<string>("");
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filtered = historyItems
    .filter((i) => filter === "All" || i.type === filter)
    .filter((i) =>
      search === "" ||
      i.title.toLowerCase().includes(search.toLowerCase()) ||
      i.source.toLowerCase().includes(search.toLowerCase()) ||
      i.result.toLowerCase().includes(search.toLowerCase())
    );

  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">History</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">analysis_history</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white">
              Analysis History
            </h1>
            <p className="text-dust-gray mt-2 max-w-xl">
              Browse all past analyses. Search, filter, and review previous results.
            </p>
          </motion.div>

          {/* Search + Filter */}
          <motion.div {...fadeInUp} className="flex flex-col sm:flex-row gap-3 mb-6">
            <div className="relative flex-1">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-dust-gray" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
                  placeholder="Search history..."
                  className="w-full bg-surface border border-border rounded-lg pl-10 pr-4 py-2.5 text-sm text-warm-white placeholder:text-dust-gray/50 focus:outline-none focus:border-amber/40 transition-colors"
                />
            </div>
            <div className="flex gap-2">
              {["All", "Text", "Image", "Video", "Source"].map((f) => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    filter === f
                      ? "bg-amber text-background"
                      : "bg-surface border border-border text-dust-gray hover:text-warm-white hover:border-amber/30"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </motion.div>

          {/* History List */}
          <motion.div {...fadeInUp} className="space-y-3">
            {paginated.map((item, i) => {
              const Icon = typeIcons[item.type];
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                  className="bg-surface border border-border rounded-xl p-4 hover:border-amber/20 transition-colors group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber/10 flex items-center justify-center shrink-0">
                      <Icon size={18} className="text-amber" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-warm-white font-medium truncate">{item.title}</p>
                      <div className="flex items-center gap-3 mt-1">
                        <span className="text-xs text-dust-gray font-mono">{item.model}</span>
                        <span className="w-1 h-1 rounded-full bg-dust-gray/30" />
                        <span className="text-xs text-dust-gray flex items-center gap-1">
                          <Clock size={10} />
                          {item.time}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`px-2.5 py-1 rounded-md text-xs font-medium border ${resultColors[item.result] || "text-dust-gray bg-dust-gray/10 border-dust-gray/20"}`}>
                        {item.result}
                      </span>
                      <span className="font-mono text-sm text-warm-white">{item.confidence}%</span>
                    </div>

                    <button className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-white/5 transition-all text-dust-gray hover:text-warm-white">
                      <Download size={16} />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-8">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-dust-gray hover:text-warm-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => (
                <button
                  key={i + 1}
                  onClick={() => setCurrentPage(i + 1)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                    currentPage === i + 1
                      ? "bg-amber text-background"
                      : "text-dust-gray hover:text-warm-white hover:bg-surface-2"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="px-3 py-1.5 rounded-lg bg-surface border border-border text-sm text-dust-gray hover:text-warm-white transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}
