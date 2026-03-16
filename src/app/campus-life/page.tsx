import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";
import { Users, Calendar, Trophy, Music } from "lucide-react";

export const metadata: Metadata = {
  title: "Campus Life | Amity University Patna",
  description: "Experience a vibrantly global campus life with world-class facilities.",
};

export default function CampusLifePage() {
  return (
    <div>
      <PageHero
        label="Campus Life"
        title="More Than Just A Classroom."
        description="Immerse yourself in a diverse, vibrant community where every day brings new opportunities to learn, grow, and connect."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="A Culture of Engagement"
            description="With over 100 student organizations, state-of-the-art sports complexes, and year-round cultural events, campus life at Amity Patna is unparalleled."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
            {[
              { title: "Student Clubs", icon: Users, stat: "100+" },
              { title: "Annual Events", icon: Calendar, stat: "50+" },
              { title: "Sports Teams", icon: Trophy, stat: "20+" },
              { title: "Cultural Fests", icon: Music, stat: "4 Major" },
            ].map((item, i) => (
              <div key={i} className="glass-card p-6 flex flex-col items-center justify-center text-center aspect-square group hover:border-primary-accent/30 transition-all">
                <item.icon size={48} className="text-white/20 group-hover:text-primary-accent mb-4 transition-colors" />
                <h3 className="text-3xl font-bold text-white mb-2">{item.stat}</h3>
                <p className="text-white/50 text-sm">{item.title}</p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>

      <SectionWrapper className="bg-primary-bg pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Campus Gallery"
            description="A glimpse into life at Amity Patna."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="relative aspect-[4/3] rounded-2xl overflow-hidden group bg-white/[0.02]"
              >
                {/* Fallback pattern for missing images to maintain premium look */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/[0.05] to-primary-accent-secondary/[0.05] border border-white/[0.04] flex items-center justify-center text-white/20">
                  <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-sm tracking-widest uppercase">View Image</span>
                </div>
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
