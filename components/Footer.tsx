"use client";

import { Droplets, Phone, Mail, MapPin, ArrowRight, Leaf } from "lucide-react";
import { FaWhatsapp, FaInstagram, FaFacebook } from "react-icons/fa";

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "About Us", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Pricing", href: "#pricing" },
  { label: "Services", href: "#services" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1f3a2c] pt-24 pb-12 text-white relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#329f6b] via-[#57c793] to-[#329f6b]" />
      
      {/* Organic shapes */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-[#329f6b]/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-[#57c793]/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container-max section-padding relative z-10">
        
        {/* Top CTA Banner */}
        <div className="bg-[#2c4238] rounded-[40px] p-10 lg:p-16 mb-20 flex flex-col md:flex-row items-center justify-between gap-10 shadow-[0_20px_50px_rgba(0,0,0,0.2)] border border-[#3a574a]">
          <div className="text-center md:text-left">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-[#f5faf7]">Ready to taste the difference?</h2>
            <p className="text-[#a0b8ac] font-body text-lg max-w-lg">Order today and get free same-day delivery in Zaheerabad. Pure hydration is just a tap away.</p>
          </div>
          <div className="flex-shrink-0">
            <a 
              href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20Alkaline%20Water" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#57c793] text-[#0f2419] px-8 py-5 rounded-full font-bold hover:bg-white hover:text-[#329f6b] transition-colors shadow-[0_10px_30px_rgba(87,199,147,0.3)] text-lg"
            >
              Order on WhatsApp <ArrowRight className="w-6 h-6" />
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <a href="#home" className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-full bg-[#57c793] flex items-center justify-center">
                <Leaf className="w-6 h-6 text-[#1f3a2c]" strokeWidth={2.5} />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-bold text-white text-2xl leading-tight tracking-tight">
                  Telangana
                </span>
                <span className="font-accent text-[#57c793] text-[11px] font-bold tracking-[0.2em] uppercase leading-tight">
                  Alkaline Water
                </span>
              </div>
            </a>
            <p className="text-[#a0b8ac] font-body text-base leading-relaxed mb-8">
              Premium 7-stage purified alkaline water (pH 8.5+) delivering health, purity, and superior hydration to Zaheerabad.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://wa.me/919985232726" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-[#2c4238] flex items-center justify-center text-white hover:bg-[#25D366] transition-all">
                <FaWhatsapp className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-[#2c4238] flex items-center justify-center text-white hover:bg-[#E1306C] transition-all">
                <FaInstagram className="w-6 h-6" />
              </a>
              <a href="#" className="w-12 h-12 rounded-full bg-[#2c4238] flex items-center justify-center text-white hover:bg-[#4267B2] transition-all">
                <FaFacebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-xl mb-8 text-white font-display">Quick Links</h3>
            <ul className="space-y-4">
              {quickLinks.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-[#a0b8ac] hover:text-[#57c793] transition-colors text-base font-body inline-flex items-center gap-3">
                    <span className="w-2 h-2 rounded-full bg-[#57c793]"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Pricing Summary */}
          <div>
            <h3 className="font-bold text-xl mb-8 text-white font-display">Our Pricing</h3>
            <div className="space-y-5">
              <div className="bg-[#2c4238] p-5 rounded-3xl border border-[#3a574a]">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-base font-bold text-white">Home Delivery</span>
                  <span className="text-[#57c793] font-bold text-xl">₹40</span>
                </div>
                <p className="text-sm text-[#a0b8ac] font-body">Per 20L Premium Jar</p>
              </div>
              <div className="bg-[#2c4238] p-5 rounded-3xl border border-[#3a574a]">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-base font-bold text-white">Self Pickup</span>
                  <span className="text-[#57c793] font-bold text-xl">₹20</span>
                </div>
                <p className="text-sm text-[#a0b8ac] font-body">Per 20L Premium Jar</p>
              </div>
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-xl mb-8 text-white font-display">Contact Us</h3>
            <ul className="space-y-6">
              <li>
                <a href="tel:+919985232726" className="flex items-start gap-4 text-[#a0b8ac] hover:text-[#57c793] transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#2c4238] flex items-center justify-center group-hover:bg-[#57c793] group-hover:text-[#1f3a2c] transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-base font-bold text-white">+91 99852 32726</span>
                    <span className="text-sm font-body">Mon-Sat, 8am-8pm</span>
                  </div>
                </a>
              </li>
              <li>
                <a href="mailto:info@telanganawater.com" className="flex items-center gap-4 text-[#a0b8ac] hover:text-[#57c793] transition-colors group">
                  <div className="w-10 h-10 rounded-full bg-[#2c4238] flex items-center justify-center group-hover:bg-[#57c793] group-hover:text-[#1f3a2c] transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <span className="text-base font-body">info@telanganawater.com</span>
                </a>
              </li>
              <li className="flex items-start gap-4 text-[#a0b8ac]">
                <div className="w-10 h-10 rounded-full bg-[#2c4238] flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <span className="text-base font-body leading-relaxed pt-1">
                  Zaheerabad, Sangareddy<br />
                  Telangana, India - 502220
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#3a574a] flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-[#a0b8ac] font-body">
          <p>&copy; {currentYear} Telangana Alkaline Water. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[#57c793] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#57c793] transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
