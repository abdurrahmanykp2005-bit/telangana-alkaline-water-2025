"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Star, Quote } from "lucide-react";

const reviews = [
  {
    name: "Ramesh Kumar",
    role: "Local Resident",
    text: "The water quality is fantastic. My family loves the taste, and the delivery is always on time. Highly recommend their 20L jars!",
    rating: 5,
  },
  {
    name: "Priya Sharma",
    role: "Fitness Coach",
    text: "As a fitness trainer, I understand the importance of alkaline water. Telangana Alkaline Water provides the perfect pH balance for my clients.",
    rating: 5,
  },
  {
    name: "Mohammed Ali",
    role: "Restaurant Owner",
    text: "We switched to their commercial supply 6 months ago. The service is prompt, and our customers frequently compliment the drinking water.",
    rating: 5,
  },
  {
    name: "Suresh Reddy",
    role: "Office Manager",
    text: "Very professional service. The WhatsApp ordering system makes it incredibly easy to manage our office's daily water needs without any hassle.",
    rating: 5,
  },
  {
    name: "Anita Desai",
    role: "Homemaker",
    text: "The 7-stage purification gives me peace of mind. The water tastes pure and sweet. Plus, the BPA-free jars are a huge plus for health.",
    rating: 5,
  },
];

export default function ReviewsCarousel() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="reviews" className="py-24 lg:py-32 bg-[#f5faf7] overflow-hidden">
      <div className="container-max section-padding mb-12" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="section-subtitle">Testimonials</span>
          <h2 className="section-title">
            Trusted by <span className="text-emerald-600">Zaheerabad</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg font-body">
            Don't just take our word for it. Here's what our community has to say about our water and service.
          </p>
        </motion.div>
      </div>

      <div className="relative max-w-[100vw]">
        {/* Fading edges */}
        <div className="absolute top-0 bottom-0 left-0 w-12 md:w-32 bg-gradient-to-r from-[#f5faf7] to-transparent z-10 pointer-events-none" />
        <div className="absolute top-0 bottom-0 right-0 w-12 md:w-32 bg-gradient-to-l from-[#f5faf7] to-transparent z-10 pointer-events-none" />

        <div className="reviews-track w-max">
          {[...reviews, ...reviews].map((review, i) => (
            <div
              key={i}
              className="card w-[320px] md:w-[400px] flex-shrink-0"
            >
              <Quote className="w-8 h-8 text-emerald-200 mb-4" />
              <div className="flex gap-1 mb-4">
                {[...Array(review.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-[#5e7a6b] mb-6 font-body text-sm leading-relaxed">
                &ldquo;{review.text}&rdquo;
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold text-lg">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-[#1f3a2c] text-sm">{review.name}</h4>
                  <p className="text-[#5e7a6b] text-xs">{review.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
