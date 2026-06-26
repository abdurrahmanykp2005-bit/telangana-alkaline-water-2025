"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import Image from "next/image";

const features = [
  "7-Stage RO + UV Purification",
  "Optimal pH Balance of 8.5+",
  "Rich in Natural Minerals",
  "100% BPA-Free Food Grade Jars",
  "Rigorous Lab Quality Testing",
  "Eco-Friendly Reusable Packaging",
];

export default function AboutSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-32 bg-white relative">
      <div className="container-max section-padding" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          
          {/* Left: Organic Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="relative h-[450px] sm:h-[550px] lg:h-[650px] w-full"
          >
            <div className="absolute inset-0 bg-[#e6f2eb] rounded-[40px] transform -rotate-3 scale-[1.02] -z-10" />
            <div className="relative h-full w-full rounded-[40px] overflow-hidden shadow-2xl border-4 border-white">
              <Image
                src="/water-facility.jpg"
                alt="Water Purification Facility"
                fill
                className="object-cover"
              />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-8 -right-4 md:-right-8 bg-white rounded-3xl p-6 shadow-[0_20px_50px_rgba(50,159,107,0.15)] flex items-center gap-5 border border-emerald-50">
              <div className="flex-shrink-0 w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center">
                <span className="text-emerald-700 font-bold text-2xl">7+</span>
              </div>
              <div className="flex flex-col pr-4">
                <span className="font-bold text-[#1f3a2c] text-xl leading-tight">Years of</span>
                <span className="text-[#5e7a6b] font-body">Excellence</span>
              </div>
            </div>
          </motion.div>

          {/* Right: Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="pt-8 lg:pt-0"
          >
            <span className="section-subtitle">Our Philosophy</span>
            <h2 className="section-title mb-6">
              Pure Water for a <span className="text-emerald-600">Healthier Life.</span>
            </h2>
            
            <p className="text-[#5e7a6b] text-lg leading-relaxed mb-6 font-body">
              Rooted in Zaheerabad, Telangana, our mission since 2017 has been simple: to provide our community with the healthiest, purest drinking water possible. 
            </p>
            <p className="text-[#5e7a6b] leading-relaxed mb-10 font-body">
              We go beyond standard filtration. Our advanced 7-stage purification system not only removes 99.99% of impurities but actively restores essential natural minerals, achieving a perfect alkaline pH of 8.5+. We believe good health starts with great hydration.
            </p>

            {/* Feature list */}
            <div className="grid sm:grid-cols-2 gap-y-4 gap-x-6 mb-12">
              {features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                  <span className="text-[#2c4238] font-bold text-sm">{feature}</span>
                </div>
              ))}
            </div>

            <a href="#products" className="btn-primary">
              Discover Our Range
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
