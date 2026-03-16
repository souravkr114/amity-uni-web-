"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import { X, ZoomIn } from "lucide-react";

const images = [
  { id: 1, category: "campus", title: "Main Academic Block" },
  { id: 2, category: "labs", title: "Advanced Robotics Lab" },
  { id: 3, category: "sports", title: "Olympic Size Pool" },
  { id: 4, category: "campus", title: "Central Library" },
  { id: 5, category: "events", title: "Annual Tech Fest" },
  { id: 6, category: "labs", title: "AI Research Center" },
  { id: 7, category: "sports", title: "Indoor Sports Complex" },
  { id: 8, category: "events", title: "Convocation Ceremony" },
  { id: 9, category: "campus", title: "Student Hostels" },
];

export default function GalleryPage() {
  const [selectedImg, setSelectedImg] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  const filteredImages = filter === "all" ? images : images.filter(img => img.category === filter);

  const filters = [
    { id: "all", label: "All Photos" },
    { id: "campus", label: "Campus" },
    { id: "labs", label: "Labs & Infra" },
    { id: "sports", label: "Sports" },
    { id: "events", label: "Events" },
  ];

  return (
    <div>
      <PageHero
        label="Gallery"
        title="Visualizing Excellence."
        description="Take a visual tour of our world-class infrastructure and vibrant campus life."
      />

      <SectionWrapper className="bg-primary-bg pt-10 pb-32">
        <div className="max-w-7xl mx-auto">
          {/* Filters */}
          <div className="flex flex-wrap justify-center gap-3 mb-16">
            {filters.map(f => (
              <button
                key={f.id}
                onClick={() => setFilter(f.id)}
                className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  filter === f.id
                    ? "bg-white text-black"
                    : "bg-white/[0.04] text-white/60 hover:text-white hover:bg-white/10"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {/* Grid */}
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            <AnimatePresence>
              {filteredImages.map((img) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4 }}
                  key={img.id}
                  onClick={() => setSelectedImg(img.id)}
                  className={`relative cursor-pointer group rounded-xl overflow-hidden bg-white/[0.03] border border-white/[0.05] ${
                    img.id === 1 || img.id === 6 ? "md:col-span-2 aspect-[2/1]" : "aspect-square block"
                  }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/[0.02] to-primary-accent-secondary/[0.02] group-hover:from-primary-accent/[0.1] group-hover:to-primary-accent-secondary/[0.2] transition-colors duration-500" />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center">
                    <ZoomIn className="text-white mb-3 translate-y-4 group-hover:translate-y-0 transition-transform duration-300" size={32} />
                    <span className="text-white/90 font-medium tracking-wide translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                      {img.title}
                    </span>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </SectionWrapper>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-black/95 backdrop-blur-xl"
            onClick={() => setSelectedImg(null)}
          >
            <button
              onClick={() => setSelectedImg(null)}
              className="absolute top-6 right-6 text-white/50 hover:text-white transition-colors"
            >
              <X size={32} />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              className="w-full max-w-5xl aspect-video bg-white/[0.05] border border-white/10 rounded-2xl flex items-center justify-center overflow-hidden relative shadow-[0_0_100px_rgba(0,80,255,0.15)]"
              onClick={(e) => e.stopPropagation()}
            >
               <div className="text-white/30 tracking-widest uppercase font-medium">Image Full View</div>
               <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent">
                 <h4 className="text-xl text-white font-medium">{images.find(img => img.id === selectedImg)?.title}</h4>
               </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
