"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Phone, Mail, Send, CheckCircle } from "lucide-react";

const contactInfo = [
  {
    icon: <MapPin className="w-6 h-6" />,
    title: "Visit Us",
    details: ["Zaheerabad, Sangareddy", "Telangana, India - 502220"],
    action: "Get Directions",
    href: "https://maps.google.com/?q=Zaheerabad",
  },
  {
    icon: <Phone className="w-6 h-6" />,
    title: "Call Us",
    details: ["+91 99852 32726", "Available Mon-Sat"],
    action: "Call Now",
    href: "tel:+919985232726",
  },
  {
    icon: <Mail className="w-6 h-6" />,
    title: "Email Us",
    details: ["info@telanganawater.com", "Support & Bulk Orders"],
    action: "Send Email",
    href: "mailto:info@telanganawater.com",
  },
];

export default function ContactSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [formState, setFormState] = useState({ name: "", phone: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 5000);
      setFormState({ name: "", phone: "", message: "" });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-[#f5faf7]">
      <div className="container-max section-padding" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-subtitle">Get in Touch</span>
          <h2 className="section-title">
            Contact <span className="text-emerald-600">Us</span>
          </h2>
          <p className="text-[#5e7a6b] text-lg max-w-xl mx-auto font-body">
            We're here to answer any questions about our water, delivery areas, or bulk pricing.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {contactInfo.map((info, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="card text-center flex flex-col items-center group"
            >
              <div className="w-14 h-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300">
                {info.icon}
              </div>
              <h3 className="font-bold text-[#1f3a2c] text-xl mb-3">{info.title}</h3>
              <div className="text-[#5e7a6b] font-body mb-6 flex-grow">
                {info.details.map((detail, idx) => (<p key={idx}>{detail}</p>))}
              </div>
              <a href={info.href} className="text-emerald-600 font-bold text-sm hover:underline">
                {info.action} &rarr;
              </a>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mt-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-[32px] overflow-hidden h-[400px] lg:h-full min-h-[400px] shadow-[0_20px_50px_rgba(50,159,107,0.1)] border-4 border-white"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d121757.26084627255!2d77.5312!3d17.6838!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcebd229f342417%3A0xc30425a75bd8cd0!2sZaheerabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1709123456789!5m2!1sen!2sin"
              width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
              referrerPolicy="no-referrer-when-downgrade" title="Google Map Location"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="card p-8 lg:p-10"
          >
            <h3 className="font-bold text-2xl text-[#1f3a2c] mb-2">Send a Message</h3>
            <p className="text-[#5e7a6b] mb-8 font-body">Or order directly via WhatsApp for instant response.</p>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-[#2c4238] ml-1">Your Name</label>
                  <input type="text" required className="input-field" placeholder="John Doe"
                    value={formState.name} onChange={(e) => setFormState({ ...formState, name: e.target.value })} />
                </div>
                <div className="space-y-1.5">
                  <label className="text-sm font-bold text-[#2c4238] ml-1">Phone Number</label>
                  <input type="tel" required className="input-field" placeholder="+91 00000 00000"
                    value={formState.phone} onChange={(e) => setFormState({ ...formState, phone: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-bold text-[#2c4238] ml-1">Message</label>
                <textarea required rows={4} className="input-field resize-none" placeholder="I'd like to order..."
                  value={formState.message} onChange={(e) => setFormState({ ...formState, message: e.target.value })}></textarea>
              </div>
              <button type="submit" disabled={isSubmitting || isSuccess}
                className="btn-primary w-full disabled:opacity-70 disabled:cursor-not-allowed justify-center">
                {isSubmitting ? (
                  <span className="flex items-center gap-2"><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Sending...</span>
                ) : isSuccess ? (
                  <span className="flex items-center gap-2"><CheckCircle className="w-5 h-5" /> Message Sent!</span>
                ) : (
                  <span className="flex items-center gap-2"><Send className="w-4 h-4" /> Send Request</span>
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-[#e6f2eb] text-center">
              <p className="text-sm text-[#5e7a6b] font-body mb-3">Prefer instant ordering?</p>
              <a href="https://wa.me/919985232726?text=Hi!%20I%20want%20to%20place%20an%20order." target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold transition-all shadow-sm hover:shadow-md">
                <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                </svg>
                Order on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
