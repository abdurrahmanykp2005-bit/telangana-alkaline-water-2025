"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { ZoomIn } from "lucide-react";

const images = [
  { src: "/gallery-1.png", alt: "20L Water Jars stacked", className: "md:col-span-2 md:row-span-2" },
  { src: "/gallery-2.png", alt: "Delivery Truck", className: "md:col-span-1 md:row-span-1" },
  { src: "/gallery-3.png", alt: "Water pouring into glass", className: "md:col-span-1 md:row-span-1" },
  { src: "/gallery-4.png", alt: "Purification Plant", className: "md:col-span-2 md:row-span-1" },
];

export default function GallerySection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" className="py-24 lg:py-32 bg-white">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Visual Tour</span>
          <h2 className="section-title">
            Our <span className="text-emerald-600">Commitment</span> in Pictures
          </h2>
          <p className="text-[#5e7a6b] text-lg max-w-xl mx-auto font-body">
            Take a look at our state-of-the-art facilities, premium packaging, and dedication to quality.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 auto-rows-[220px]">
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1, ease: "easeOut" }}
              className={`relative gallery-item bg-[#f5faf7] border-[6px] border-white ${img.className}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
              />
              <div className="gallery-overlay absolute inset-0 bg-[#1f3a2c]/50 opacity-0 flex items-center justify-center backdrop-blur-sm">
                <div className="w-16 h-16 rounded-full bg-emerald-500 flex items-center justify-center shadow-lg">
                  <ZoomIn className="w-8 h-8 text-white" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
