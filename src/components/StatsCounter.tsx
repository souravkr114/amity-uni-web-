"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";

function AnimatedNumber({ value, isInView }: { value: number; isInView: boolean }) {
  const [displayed, setDisplayed] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const step = (timestamp: number) => {
      if (!start) start = timestamp;
      const progress = Math.min((timestamp - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayed(Math.floor(eased * value));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, value]);

  return <>{displayed.toLocaleString()}</>;
}

const stats = [
  { value: 25000, suffix: "+", label: "Students" },
  { value: 500, suffix: "+", label: "Faculty Members" },
  { value: 150, suffix: "+", label: "Research Papers" },
  { value: 50, suffix: "+", label: "Global Partners" },
];

export default function StatsCounter() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
      {stats.map((stat, i) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: i * 0.1 }}
          className="text-center"
        >
          <div className="text-3xl md:text-5xl font-bold text-white/90 tracking-tight">
            <AnimatedNumber value={stat.value} isInView={isInView} />
            <span className="gradient-text">{stat.suffix}</span>
          </div>
          <p className="mt-2 text-sm text-white/40 tracking-wide">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
