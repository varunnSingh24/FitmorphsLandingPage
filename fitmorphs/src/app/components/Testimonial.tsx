"use client";
import { motion } from "framer-motion";

export default function Testimonials({ items = [] }) {
  const data = items.length
    ? items
    : [
      {
        name: "STestimonial",
        quote: "FitMorphs changed my life!",
        img: "/sarah.jpg",
      },
      {
        name: "Testimonial1",
        quote: "Personalized approach made all the difference.",
        img: "/david.jpg",
      },
      {
        name: "Golu",
        quote: "I reversed my diabetes and feel amazing!",
        img: "/emily.jpg",
      },
    ];
  return (
    <div className="overflow-x-auto snap-x snap-mandatory flex gap-4 p-4">
      {data.map((t, idx) => (
        <motion.div
          key={idx}
          className="min-w-[260px] snap-start bg-white rounded-lg p-4 shadow"
          whileHover={{ scale: 1.02 }}
        >
          <div
            className="aspect-square rounded-lg bg-cover"
            style={{ backgroundImage: `url(${t.img})` }}
          />
          <h3 className="mt-3 font-bold text-black">{t.name}</h3>
          <p className="text-sm font-bold text-black mt-1">{t.quote}</p>
        </motion.div>
      ))}
    </div>
  );
}
