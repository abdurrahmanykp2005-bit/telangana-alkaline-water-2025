"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldCheck, MapPin, Droplet } from "lucide-react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section id="home" className="relative pt-36 pb-24 lg:pt-44 lg:pb-32 bg-[#f5faf7] overflow-hidden">
      {/* Organic decorative background shapes */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[#e6f2eb] rounded-[40%_60%_70%_30%/40%_50%_60%_50%] -z-10 -translate-y-1/4 translate-x-1/4 mix-blend-multiply opacity-70 animate-[spin_30s_linear_infinite]" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-[#dcfce7] rounded-[60%_40%_30%_70%/60%_30%_70%_40%] -z-10 translate-y-1/4 -translate-x-1/4 mix-blend-multiply opacity-50 animate-[spin_40s_linear_infinite_reverse]" />
      
      <div className="container-max section-padding">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-8">
          
          {/* Left Content */}
          <motion.div 
            className="flex-1 text-center lg:text-left z-10"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-emerald-100 shadow-sm text-emerald-700 font-bold text-sm mb-6">
              <MapPin size={16} className="text-emerald-500" />
              <span>Zaheerabad's Purest Hydration</span>
            </div>
            
            <h1 className="font-display font-bold text-[#1f3a2c] text-4xl sm:text-5xl lg:text-[4rem] leading-[1.1] mb-6">
              Nourish Your Body <br />
              <span className="text-[#329f6b]">Naturally.</span>
            </h1>
            
            <p className="text-[#5e7a6b] text-lg lg:text-xl font-body max-w-2xl mx-auto lg:mx-0 mb-8">
              Experience the restorative power of premium alkaline water. 
              Purified to perfection, infused with essential minerals, and delivered fresh in eco-friendly jars.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-12">
              <a 
                href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20Alkaline%20Water" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-primary w-full sm:w-auto"
              >
                Order via WhatsApp
              </a>
              <a href="#products" className="btn-outline w-full sm:w-auto">
                Explore Products
              </a>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4 text-sm font-bold text-[#2c4238]">
              <div className="flex items-center gap-2">
                <Leaf className="w-5 h-5 text-emerald-500" />
                <span>100% BPA-Free</span>
              </div>
              <div className="flex items-center gap-2">
                <Droplet className="w-5 h-5 text-emerald-500" />
                <span>pH 8.5+</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-500" />
                <span>7-Stage Purified</span>
              </div>
            </div>
          </motion.div>

          {/* Right Image */}
          <motion.div 
            className="flex-1 relative w-full max-w-[550px] lg:max-w-none aspect-square lg:aspect-auto lg:h-[650px] flex items-center justify-center z-10"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            {/* Soft backdrop for jar */}
            <div className="absolute inset-0 bg-white/60 backdrop-blur-2xl rounded-full shadow-[0_20px_50px_rgba(50,159,107,0.1)] border border-white/50" />
            
            <div className="relative w-[90%] h-[90%] drop-shadow-2xl z-10">
              <Image 
                src="/hero-jar.png" 
                alt="20L Premium Alkaline Water Jar" 
                fill 
                className="object-contain"
                priority
              />
            </div>
          </motion.div>
          
        </div>
      </div>

      {/* Bottom Wave Divider */}
      <div className="wave-divider text-white">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.5,189.7,100.2,233.14,86,275.52,70.5,321.39,56.44Z" className="fill-current"></path>
        </svg>
      </div>
    </section>
  );
}
