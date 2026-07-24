/*
 * Navbar — Noir Observatory style
 * Dark, cinematic navigation with amber accents
 * Stays transparent over hero, transitions to solid on scroll
 */
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "Text", href: "/analyze/text" },
  { label: "Image", href: "/analyze/image" },
  { label: "Video", href: "/analyze/video" },
  { label: "Source", href: "/analyze/source" },
  { label: "History", href: "/history" },
  { label: "Datasets", href: "/datasets-models" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <nav className="container flex items-center justify-between h-16">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <img
            src="/manus-storage/logo_2e00f548.png"
            alt="TruthLens AI"
            className="w-9 h-9 rounded-md object-contain"
          />
          <span className="font-display text-lg font-bold tracking-tight">
            <span className="text-warm-white">Truth</span>
            <span className="text-amber">Lens</span>
            <span className="text-dust-gray text-xs font-mono ml-1 tracking-wider">AI</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all duration-200 ${
                location === link.href
                  ? "text-amber bg-amber/10"
                  : "text-dust-gray hover:text-warm-white hover:bg-white/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-amber text-background rounded-md text-sm font-semibold hover:bg-amber/90 transition-all duration-200 active:scale-95"
            style={{ transition: "all 160ms cubic-bezier(0.23, 1, 0.32, 1)" }}
          >
            Get Started
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-dust-gray hover:text-warm-white transition-colors"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="lg:hidden bg-background/98 backdrop-blur-xl border-b border-border"
          >
            <div className="container py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2.5 rounded-md text-sm font-medium transition-all ${
                    location === link.href
                      ? "text-amber bg-amber/10"
                      : "text-dust-gray hover:text-warm-white hover:bg-white/5"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/dashboard"
                className="mt-2 px-4 py-2.5 bg-amber text-background rounded-md text-sm font-semibold text-center"
              >
                Get Started
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
