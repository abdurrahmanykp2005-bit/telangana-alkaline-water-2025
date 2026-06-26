"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "What makes your water different from regular RO water?",
    a: "Unlike standard RO water which can be acidic and stripped of minerals, our water goes through an additional alkaline ionization process. This restores essential minerals (Calcium, Magnesium, Potassium) and raises the pH to 8.5+, providing superior hydration and health benefits.",
  },
  {
    q: "Do you offer free home delivery?",
    a: "Yes, we offer free same-day home delivery for all orders within Zaheerabad town limits when you order before 6 PM.",
  },
  {
    q: "Are your 20L jars safe and BPA-free?",
    a: "Absolutely. We exclusively use high-grade, certified BPA-free polycarbonate jars. Every jar undergoes a rigorous 3-step hot-wash sanitization process before being refilled.",
  },
  {
    q: "How can I place an order?",
    a: "The easiest way is to click the 'Order on WhatsApp' button on our website. You can also call us directly at +91 99852 32726.",
  },
  {
    q: "Do you supply water for events and weddings?",
    a: "Yes! We handle bulk orders for weddings, corporate events, and parties. We recommend placing event orders at least 48 hours in advance to ensure availability.",
  },
];

export default function FAQSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 lg:py-32 bg-white">
      <div className="container-max section-padding" ref={ref}>
        <div className="grid lg:grid-cols-12 gap-12">
          
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <span className="section-subtitle">Got Questions?</span>
            <h2 className="section-title">
              Frequently Asked <span className="text-emerald-600">Questions</span>
            </h2>
            <p className="text-[#5e7a6b] text-lg font-body mb-8">
              Everything you need to know about our alkaline water, delivery process, and quality standards.
            </p>
            <div className="p-6 bg-[#e6f2eb] rounded-3xl border border-emerald-100">
              <h3 className="font-bold text-[#1f3a2c] mb-2">Still have questions?</h3>
              <p className="text-[#5e7a6b] text-sm mb-4 font-body">We're here to help! Chat with our friendly team.</p>
              <a href="#contact" className="text-emerald-600 font-bold text-sm hover:underline">Contact Support &rarr;</a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 flex flex-col gap-4"
          >
            {faqs.map((faq, i) => (
              <div
                key={i}
                className={`card p-0 overflow-hidden transition-colors duration-300 ${openIndex === i ? 'border-2 border-emerald-300 bg-[#f5faf7]' : ''}`}
              >
                <button
                  className="w-full text-left px-6 py-5 flex items-center justify-between focus:outline-none"
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                >
                  <span className="font-bold text-[#1f3a2c] pr-4">{faq.q}</span>
                  <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${openIndex === i ? 'bg-emerald-500 text-white' : 'bg-[#e6f2eb] text-[#329f6b]'}`}>
                    <ChevronDown className={`w-5 h-5 transition-transform duration-300 ${openIndex === i ? "rotate-180" : ""}`} />
                  </div>
                </button>
                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                      <div className="px-6 pb-5 pt-0 text-[#5e7a6b] font-body text-sm leading-relaxed border-t border-emerald-100 mt-2">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
