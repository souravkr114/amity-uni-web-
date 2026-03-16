"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";
import { Cpu, Atom, Zap, Globe, Plus, Minus } from "lucide-react";

const labs = [
  {
    id: "ai",
    title: "Artificial Intelligence Lab",
    icon: Cpu,
    summary: "Advancing machine learning models for healthcare and autonomous systems.",
    details: "Our AI lab is equipped with state-of-the-art GPU clusters and partners with top tech firms. Current research areas include natural language processing for low-resource languages, predictive healthcare analytics, and ethical AI frameworks.",
    stats: ["12 Active Projects", "45 Published Papers", "$2M Funding"],
  },
  {
    id: "robotics",
    title: "Advanced Robotics Center",
    icon: Atom,
    summary: "Developing versatile robotic systems for industrial and exploratory applications.",
    details: "The ARC focuses on autonomous navigation, soft robotics, and human-robot interaction. Recent breakthroughs include a deep-sea exploration swarm and precise surgical robotic arms developed in collaboration with leading hospitals.",
    stats: ["8 Patents", "25 Global Partners", "Award-Winning Team"],
  },
  {
    id: "energy",
    title: "Renewable Energy Hub",
    icon: Zap,
    summary: "Innovating sustainable energy solutions for next-generation power grids.",
    details: "Dedicated to solving the global energy crisis, this hub works on ultra-efficient solar cells, novel battery chemistries with zero rare-earth metals, and smart grid optimization algorithms.",
    stats: ["3 Govt Grants", "10MW Microgrid", "Zero-Carbon Goal"],
  },
  {
    id: "data",
    title: "Global Data Observatory",
    icon: Globe,
    summary: "Analyzing massive datasets to understand global socio-economic trends.",
    details: "Utilizing petabytes of data, this observatory tracks everything from climate change impacts to global supply chain vulnerabilities, providing critical insights to policymakers worldwide.",
    stats: ["50 PB Storage", "UN Partnership", "Live Dashboards"],
  },
];

export default function ResearchPage() {
  const [activeLab, setActiveLab] = useState<string | null>(null);

  return (
    <div>
      <PageHero
        label="Research"
        title="Discoveries That Change Everything."
        description="Amity Patna is at the forefront of global research, pushing the boundaries of what's possible in science, technology, and society."
      />

      <SectionWrapper className="bg-primary-bg pb-32">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Centers of Excellence"
            description="Our dedicated innovation labs harbor some of the brightest minds working on humanity's toughest challenges."
          />

          <div className="max-w-4xl mx-auto space-y-4 mt-16">
            {labs.map((lab) => (
              <motion.div
                key={lab.id}
                className="glass-card overflow-hidden"
                initial={false}
              >
                <div
                  className="p-6 md:p-8 cursor-pointer flex items-center justify-between group"
                  onClick={() => setActiveLab(activeLab === lab.id ? null : lab.id)}
                >
                  <div className="flex items-center gap-6">
                    <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-white/70 group-hover:text-primary-accent group-hover:scale-110 transition-all">
                      <lab.icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-xl md:text-2xl font-semibold text-white/90 group-hover:text-white transition-colors">
                        {lab.title}
                      </h3>
                      <p className="text-white/50 text-sm mt-1">{lab.summary}</p>
                    </div>
                  </div>
                  <div className="text-white/40 group-hover:text-white transition-colors">
                    {activeLab === lab.id ? <Minus size={24} /> : <Plus size={24} />}
                  </div>
                </div>

                <AnimatePresence>
                  {activeLab === lab.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-2 border-t border-white/[0.04] mt-2">
                        <p className="text-white/60 leading-relaxed mb-8 text-lg">
                          {lab.details}
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                          {lab.stats.map((stat, i) => (
                            <div key={i} className="bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-center">
                              <div className="text-white/80 font-medium">{stat}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
