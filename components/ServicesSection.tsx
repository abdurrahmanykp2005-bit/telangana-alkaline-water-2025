"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Home, Building2, Repeat, Phone, Clock, Users } from "lucide-react";

const services = [
  {
    icon: <Home className="w-6 h-6" />,
    title: "Residential Delivery",
    desc: "Scheduled or on-demand delivery for homes and apartments across Zaheerabad and surrounding areas.",
  },
  {
    icon: <Building2 className="w-6 h-6" />,
    title: "Office & Commercial",
    desc: "Bulk supply for offices, restaurants, gyms, hospitals, and hotels with priority scheduling.",
  },
  {
    icon: <Repeat className="w-6 h-6" />,
    title: "Subscription Plans",
    desc: "Subscribe for weekly or biweekly deliveries and never worry about running out of water again.",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "WhatsApp Ordering",
    desc: "Place, track, and manage your orders instantly via WhatsApp. No app download required.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Express Service",
    desc: "Run out of water unexpectedly? Use our express delivery option for emergency supplies within hours.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Event Supply",
    desc: "Bulk water supply for weddings, corporate events, and parties at special discounted rates.",
  },
];

export default function ServicesSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="py-24 lg:py-32 bg-white">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">What We Offer</span>
          <h2 className="section-title">
            Our <span className="text-emerald-600">Services</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg max-w-xl mx-auto font-body">
            From homes to corporations, we have a service tailored for your every hydration need.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((svc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card group"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                  {svc.icon}
                </div>
                <h3 className="text-lg font-bold text-[#1f3a2c] leading-tight">
                  {svc.title}
                </h3>
              </div>
              <p className="text-[#5e7a6b] text-sm leading-relaxed font-body">
                {svc.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
