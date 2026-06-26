"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Zap, Shield, Leaf, Truck, Clock, HeartPulse, Droplets } from "lucide-react";

const reasons = [
  {
    icon: <HeartPulse className="w-6 h-6" />,
    title: "Health Benefits",
    desc: "Alkaline water neutralizes acid in the body, boosts metabolism, and improves energy levels naturally.",
  },
  {
    icon: <Droplets className="w-6 h-6" />,
    title: "Superior Purity",
    desc: "7-stage RO + UV + Alkaline ionization removes 99.99% of contaminants, heavy metals, and bacteria.",
  },
  {
    icon: <Truck className="w-6 h-6" />,
    title: "Same-Day Delivery",
    desc: "Order before 6 PM and receive your water the same day. We serve all areas of Zaheerabad and nearby.",
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Instant Ordering",
    desc: "Order in seconds via WhatsApp. No apps, no hassle. Just a quick message and we'll handle the rest.",
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: "BPA-Free Jars",
    desc: "Our polycarbonate jars are certified BPA-free, food-grade, and undergo sanitization before every refill.",
  },
  {
    icon: <Leaf className="w-6 h-6" />,
    title: "Eco-Conscious",
    desc: "Reusable jar system reduces single-use plastic. Every jar saves ~20 plastic bottles from landfills.",
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-24 lg:py-32 bg-[#f5faf7]">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="section-subtitle">Why Choose Us</span>
          <h2 className="section-title">
            The Natural Choice for <span className="text-emerald-600">Hydration</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg font-body">
            We don't just deliver water; we deliver health, convenience, and peace of mind.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card group"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-[#1f3a2c] mb-3">{item.title}</h3>
              <p className="text-[#5e7a6b] font-body leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
