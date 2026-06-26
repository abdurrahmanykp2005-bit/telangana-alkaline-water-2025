"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ShoppingCart, CheckCircle2 } from "lucide-react";

const products = [
  {
    name: "20L Alkaline Jar",
    volume: "20 Litres",
    deliveryPrice: "₹40",
    pickupPrice: "₹20",
    tag: "Most Popular",
    description: "Perfect for families and offices. BPA-free polycarbonate jar with alkaline pH 8.5+.",
    features: ["pH 8.5+ Alkaline", "BPA-Free Jar", "Same-Day Delivery", "Sanitized Before Use"],
    popular: true,
  },
  {
    name: "10L Alkaline Jar",
    volume: "10 Litres",
    deliveryPrice: "₹25",
    pickupPrice: "₹12",
    tag: "For Small Families",
    description: "Ideal for couples and small families. Lightweight, easy to handle and store.",
    features: ["pH 8.5+ Alkaline", "BPA-Free Jar", "Next-Day Delivery", "Eco-Friendly"],
    popular: false,
  },
  {
    name: "5L Alkaline Bottle",
    volume: "5 Litres",
    deliveryPrice: "₹15",
    pickupPrice: "₹8",
    tag: "Travel & Office",
    description: "Great for on-the-go hydration. Compact, portable, and perfect for office use.",
    features: ["pH 8.5+ Alkaline", "Portable Size", "Available Daily", "100% Pure"],
    popular: false,
  },
];

export default function ProductsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="products" className="py-24 lg:py-32 bg-[#f5faf7] relative">
      <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-emerald-100 rounded-full blur-[100px] opacity-40 -translate-y-1/2 -z-10" />
      
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Hydration Solutions</span>
          <h2 className="section-title">
            Natural <span className="text-emerald-600">Hydration</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg max-w-xl mx-auto font-body">
            Choose the perfect size for your household or business. Every drop is guaranteed 
            to deliver optimal alkalinity and essential minerals.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className={`card relative flex flex-col ${product.popular ? 'border-2 border-emerald-400 shadow-[0_20px_40px_rgba(50,159,107,0.15)] transform md:-translate-y-4' : 'mt-4 md:mt-8'}`}
            >
              {product.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-emerald-500 text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg shadow-emerald-500/30">
                  {product.tag}
                </div>
              )}
              
              <div className="text-center mb-8 pt-4">
                <h3 className="text-2xl font-bold text-[#1f3a2c] mb-3">{product.name}</h3>
                <p className="text-[#5e7a6b] text-sm font-body leading-relaxed">{product.description}</p>
              </div>

              <div className="flex justify-center gap-6 mb-8 pb-8 border-b border-[#e6f2eb]">
                <div className="text-center">
                  <p className="text-[#329f6b] text-xs uppercase font-bold tracking-wider mb-2">Delivery</p>
                  <p className="text-4xl font-display font-bold text-[#1f3a2c]">{product.deliveryPrice}</p>
                </div>
                <div className="w-px bg-[#e6f2eb]"></div>
                <div className="text-center">
                  <p className="text-[#329f6b] text-xs uppercase font-bold tracking-wider mb-2">Pickup</p>
                  <p className="text-4xl font-display font-bold text-[#1f3a2c]">{product.pickupPrice}</p>
                </div>
              </div>

              <div className="flex-grow mb-10">
                <ul className="space-y-4">
                  {product.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-3">
                      <div className="w-6 h-6 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                      </div>
                      <span className="text-[#2c4238] font-bold text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={`https://wa.me/919985232726?text=Hi!%20I%20want%20to%20order%20the%20${encodeURIComponent(product.name)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full text-center ${product.popular ? 'btn-primary' : 'btn-outline'}`}
              >
                <ShoppingCart className="w-5 h-5 mr-2 inline" />
                Order Now
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
