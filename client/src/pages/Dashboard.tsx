/*
 * Dashboard — TruthLens AI Analytics Dashboard
 * Noir Observatory: Dark, asymmetric grid, amber accents
 * Recharts for data visualization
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
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Activity,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
} from "recharts";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.4 },
};

// Mock data
const weeklyData = [
  { day: "Mon", analyses: 142, fake: 38 },
  { day: "Tue", analyses: 187, fake: 52 },
  { day: "Wed", analyses: 156, fake: 41 },
  { day: "Thu", analyses: 203, fake: 67 },
  { day: "Fri", analyses: 178, fake: 48 },
  { day: "Sat", analyses: 134, fake: 35 },
  { day: "Sun", analyses: 98, fake: 28 },
];

const categoryData = [
  { name: "Fake Text", value: 35, color: "#F5A623" },
  { name: "Fake Images", value: 25, color: "#C67A4A" },
  { name: "Fake Videos", value: 18, color: "#E8743A" },
  { name: "Bias Detection", value: 12, color: "#2DD4A0" },
  { name: "Source Check", value: 10, color: "#5B8DEF" },
];

const biasData = [
  { name: "Left", value: 28 },
  { name: "Center-Left", value: 22 },
  { name: "Center", value: 35 },
  { name: "Center-Right", value: 10 },
  { name: "Right", value: 5 },
];

const stats = [
  { label: "Total Analyses", value: "1,108", change: "+12%", icon: Activity },
  { label: "Fake Detected", value: "309", change: "+8%", icon: AlertTriangle, warn: true },
  { label: "Sources Verified", value: "47,234", change: "+3%", icon: Shield },
  { label: "Avg Response", value: "1.8s", change: "-15%", icon: TrendingUp, positive: true },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="pt-24 pb-16">
        <div className="container">
          {/* Header */}
          <motion.div {...fadeInUp} className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="font-mono text-xs text-amber uppercase tracking-wider">Dashboard</span>
              <span className="w-1 h-1 rounded-full bg-amber" />
              <span className="font-mono text-xs text-dust-gray">Analytics Overview</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-warm-white">
              Intelligence Command Center
            </h1>
            <p className="text-dust-gray mt-2 max-w-xl">
              Real-time overview of all analyses, detection rates, and system performance.
            </p>
          </motion.div>

          {/* Quick Actions */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
            {[
              { label: "Text Analysis", href: "/analyze/text", icon: FileText },
              { label: "Image Detection", href: "/analyze/image", icon: ImageIcon },
              { label: "Video Check", href: "/analyze/video", icon: Video },
              { label: "Source Verify", href: "/analyze/source", icon: Shield },
            ].map((action) => (
              <Link
                key={action.label}
                href={action.href}
                className="flex items-center gap-3 p-4 bg-surface border border-border rounded-xl hover:border-amber/30 hover:bg-surface-2/60 transition-all duration-200 group"
              >
                <div className="w-9 h-9 rounded-lg bg-amber/10 flex items-center justify-center group-hover:bg-amber/20 transition-colors">
                  <action.icon size={18} className="text-amber" />
                </div>
                <span className="text-sm font-medium text-warm-white">{action.label}</span>
              </Link>
            ))}
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
                className="bg-surface border border-border rounded-xl p-5"
              >
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-dust-gray font-medium">{stat.label}</span>
                  <stat.icon size={16} className={stat.warn ? "text-orange-400" : stat.positive ? "text-emerald-mute" : "text-dust-gray"} />
                </div>
                <p className="font-display text-2xl font-bold text-warm-white">{stat.value}</p>
                <p className={`text-xs mt-1 ${stat.positive ? "text-emerald-mute" : stat.warn ? "text-orange-400" : "text-dust-gray"}`}>
                  {stat.change} vs last week
                </p>
              </motion.div>
            ))}
          </div>

          {/* Charts Row */}
          <div className="grid lg:grid-cols-3 gap-5 mb-8">
            {/* Area Chart */}
            <motion.div {...fadeInUp} className="lg:col-span-2 bg-surface border border-border rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-warm-white mb-1">Weekly Analysis Volume</h3>
              <p className="text-xs text-dust-gray mb-4">Total analyses and fake content detected</p>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="gradTotal" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#F5A623" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#F5A623" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="gradFake" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#E8743A" stopOpacity={0.3} />
                        <stop offset="100%" stopColor="#E8743A" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="day" tick={{ fill: "#8A8680", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8A8680", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#141416",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                      labelStyle={{ color: "#E8E4DF" }}
                    />
                    <Area type="monotone" dataKey="analyses" stroke="#F5A623" fill="url(#gradTotal)" strokeWidth={2} />
                    <Area type="monotone" dataKey="fake" stroke="#E8743A" fill="url(#gradFake)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Pie Chart */}
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-warm-white mb-1">Detection Categories</h3>
              <p className="text-xs text-dust-gray mb-4">Breakdown by analysis type</p>
              <div className="h-52">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={categoryData}
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={80}
                      paddingAngle={3}
                      dataKey="value"
                    >
                      {categoryData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#141416",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-2 mt-2">
                {categoryData.map((item) => (
                  <div key={item.name} className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="text-xs text-dust-gray">{item.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Bias Chart + Recent */}
          <div className="grid lg:grid-cols-2 gap-5">
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-warm-white mb-1">Bias Distribution</h3>
              <p className="text-xs text-dust-gray mb-4">Political leanings detected across all analyses</p>
              <div className="h-48">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={biasData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                    <XAxis dataKey="name" tick={{ fill: "#8A8680", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fill: "#8A8680", fontSize: 11 }} axisLine={false} tickLine={false} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#141416",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: "8px",
                        fontSize: "12px",
                      }}
                    />
                    <Bar dataKey="value" fill="#F5A623" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div {...fadeInUp} className="bg-surface border border-border rounded-xl p-6">
              <h3 className="font-display text-lg font-semibold text-warm-white mb-1">Recent Activity</h3>
              <p className="text-xs text-dust-gray mb-4">Latest analyses performed</p>
              <div className="space-y-3">
                {[
                  { type: "Text", result: "Fake", time: "2m ago", source: "social-media-post.txt" },
                  { type: "Image", result: "Authentic", time: "8m ago", source: "news-photo.jpg" },
                  { type: "Source", result: "Verified", time: "15m ago", source: "reuters.com" },
                  { type: "Video", result: "Manipulated", time: "23m ago", source: "clip_4291.mp4" },
                  { type: "Text", result: "Authentic", time: "31m ago", source: "editorial-article.txt" },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between p-3 rounded-lg bg-surface-2/40 border border-border/50"
                  >
                    <div className="flex items-center gap-3">
                      {item.result === "Fake" || item.result === "Manipulated" ? (
                        <AlertTriangle size={16} className="text-orange-400" />
                      ) : (
                        <CheckCircle size={16} className="text-emerald-mute" />
                      )}
                      <div>
                        <p className="text-sm text-warm-white font-medium">{item.source}</p>
                        <p className="text-xs text-dust-gray">{item.type} Analysis</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className={`text-xs font-mono ${item.result === "Fake" || item.result === "Manipulated" ? "text-orange-400" : "text-emerald-mute"}`}>
                        {item.result}
                      </p>
                      <p className="text-xs text-dust-gray">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
