"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Check, Store, Truck } from "lucide-react";

export default function PricingSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-[#f5faf7]">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="section-subtitle">Transparent Pricing</span>
          <h2 className="section-title">
            Simple & <span className="text-emerald-600">Affordable</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg font-body">
            No hidden fees, no subscriptions required. Just pay for what you drink.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Option 1: Pickup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="card text-center relative overflow-hidden"
          >
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Store className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-2xl font-bold text-[#1f3a2c] mb-2">Self Pickup</h3>
            <p className="text-[#5e7a6b] mb-6 font-body text-sm">Visit our plant in Zaheerabad</p>
            <div className="mb-8">
              <span className="text-5xl font-display font-bold text-[#1f3a2c]">₹20</span>
              <span className="text-[#5e7a6b] font-medium"> / 20L Jar</span>
            </div>
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-3 text-[#2c4238]">
                <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>Lowest possible price</span>
              </li>
              <li className="flex items-center gap-3 text-[#2c4238]">
                <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>See our purification plant live</span>
              </li>
            </ul>
            <a href="#contact" className="btn-outline w-full">Get Directions</a>
          </motion.div>

          {/* Option 2: Delivery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="card border-2 border-emerald-400 bg-white text-center relative overflow-hidden shadow-[0_20px_40px_rgba(50,159,107,0.15)]"
          >
            <div className="absolute top-0 right-0 bg-emerald-500 text-white text-xs font-bold px-4 py-2 rounded-bl-2xl uppercase tracking-wide">
              Recommended
            </div>
            <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Truck className="w-8 h-8 text-emerald-700" />
            </div>
            <h3 className="text-2xl font-bold text-[#1f3a2c] mb-2">Home Delivery</h3>
            <p className="text-[#5e7a6b] mb-6 font-body text-sm">Delivered straight to your doorstep</p>
            <div className="mb-8">
              <span className="text-5xl font-display font-bold text-emerald-600">₹40</span>
              <span className="text-[#5e7a6b] font-medium"> / 20L Jar</span>
            </div>
            <ul className="text-left space-y-4 mb-8">
              <li className="flex items-center gap-3 text-[#2c4238]">
                <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>Free delivery across Zaheerabad</span>
              </li>
              <li className="flex items-center gap-3 text-[#2c4238]">
                <Check className="w-5 h-5 text-emerald-500 flex-shrink-0" />
                <span>Same-day delivery before 6 PM</span>
              </li>
            </ul>
            <a
              href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20a%2020L%20Jar%20for%20Home%20Delivery"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full"
            >
              Order Delivery
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
