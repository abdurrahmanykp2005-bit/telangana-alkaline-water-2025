"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Droplets, Leaf } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#pricing" },
  { label: "Services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/90 backdrop-blur-md shadow-sm py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container-max section-padding">
          <div className="bg-white/80 backdrop-blur-lg border border-emerald-100/50 rounded-full px-6 py-3 flex items-center justify-between shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            
            {/* Logo */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#home");
              }}
              className="flex items-center gap-3 group"
            >
              <div className="relative w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center transition-all duration-300 group-hover:bg-emerald-200">
                <Leaf className="w-5 h-5 text-emerald-700" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-slate-800 text-lg leading-tight tracking-tight">
                  Telangana
                </span>
                <span className="font-accent text-emerald-600 text-[10px] font-bold tracking-[0.2em] uppercase leading-tight">
                  Alkaline Water
                </span>
              </div>
            </a>

            {/* Desktop Nav Links */}
            <div className="hidden xl:flex items-center gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`nav-link ${activeSection === link.href.substring(1) ? 'active' : ''}`}
                >
                  {link.label}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-6">
              <a
                href="tel:+919985232726"
                className="flex items-center gap-2 text-sm text-slate-600 hover:text-emerald-700 transition-colors duration-200 font-bold"
              >
                <Phone className="w-4 h-4 text-emerald-500" />
                <span>+91 99852 32726</span>
              </a>
              <a
                href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20Alkaline%20Water"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary py-2.5 px-6 text-sm"
              >
                Order Now
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              className="lg:hidden p-2 rounded-full bg-emerald-50 text-emerald-800 hover:bg-emerald-100 transition-colors"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle mobile menu"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden pt-[100px] px-4 pb-4"
          >
            <div
              className="absolute inset-0 bg-slate-900/20 backdrop-blur-sm"
              onClick={() => setMenuOpen(false)}
            />
            <div className="relative bg-white rounded-3xl border border-emerald-100 shadow-2xl p-6 flex flex-col max-h-[calc(100vh-120px)] overflow-y-auto">
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className="py-3.5 px-4 rounded-2xl text-slate-700 hover:text-emerald-700 hover:bg-emerald-50 transition-all font-semibold"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
              <div className="mt-6 flex flex-col gap-3">
                <a
                  href="tel:+919985232726"
                  className="flex items-center justify-center gap-2 text-emerald-700 font-bold py-4 bg-emerald-50 rounded-2xl"
                >
                  <Phone className="w-5 h-5" />
                  Call: +91 99852 32726
                </a>
                <a
                  href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20Alkaline%20Water"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full py-4 text-base"
                >
                  Order on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
