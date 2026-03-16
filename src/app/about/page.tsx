import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";

export const metadata: Metadata = {
  title: "About Us | Amity University Patna",
  description: "Learn about our history, vision, and the leadership driving Amity Patna.",
};

const leaders = [
  {
    name: "Dr. Ashok K. Chauhan",
    title: "Founder President, Amity Education Group",
    quote: "Our mission is to empower the youth by providing them with a holistic education that blends modernity with tradition.",
  },
  {
    name: "Dr. Aseem Chauhan",
    title: "Chancellor, Amity University",
    quote: "Amity Patna is built on the foundation of research, innovation, and a relentless pursuit of academic excellence.",
  },
  {
    name: "Dr. TR Venkatesh",
    title: "Vice Chancellor, Amity University Patna",
    quote: "We are committed to creating an ecosystem where students can thrive, discover their passions, and become global leaders.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <PageHero
        label="About Us"
        title="A Legacy of Excellence."
        description="Amity University Patna is a testament to the belief that world-class education can transform societies and build extraordinary futures."
      />

      {/* Vision & Mission */}
      <SectionWrapper className="bg-primary-bg-secondary pt-20 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-white/90 tracking-tight mb-8">
              Our Vision
            </h2>
            <p className="text-xl text-white/60 leading-relaxed font-light">
              To be a world-class center of creativity and innovation, advancing boundaries of knowledge and transforming society through value-based education.
            </p>
          </div>
          <div className="glass-card p-10 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary-accent opacity-20 blur-[50px] -translate-y-1/2 translate-x-1/2" />
            <h2 className="text-2xl font-semibold text-white/90 tracking-tight mb-6">
              Our Mission
            </h2>
            <ul className="space-y-4 text-white/50 leading-relaxed">
              <li className="flex gap-3">
                <span className="text-primary-accent mt-1">✓</span> Provide holistic education with deep industry integration
              </li>
              <li className="flex gap-3">
                <span className="text-primary-accent mt-1">✓</span> Foster a culture of extreme research and innovation
              </li>
              <li className="flex gap-3">
                <span className="text-primary-accent mt-1">✓</span> Develop global leaders with a strong ethical foundation
              </li>
            </ul>
          </div>
        </div>
      </SectionWrapper>

      {/* Leadership */}
      <SectionWrapper className="bg-primary-bg pt-20 pb-32 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Leadership"
            description="Guided by visionaries who believe in the transformative power of education."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
            {leaders.map((leader, i) => (
              <div key={i} className="flex flex-col h-full">
                <div className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden mb-6 bg-white/[0.03] border border-white/[0.06] group">
                  {/* Image placeholder */}
                  <div className="absolute inset-0 flex items-center justify-center text-white/20">
                    <span className="opacity-0 group-hover:opacity-100 transition-opacity text-sm tracking-widest uppercase">Portrait</span>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-transparent to-transparent opacity-80" />
                </div>
                <h3 className="text-xl font-medium text-white/90">{leader.name}</h3>
                <p className="text-sm text-primary-accent mb-4">{leader.title}</p>
                <p className="text-white/40 text-sm leading-relaxed mt-auto italic">
                  &quot;{leader.quote}&quot;
                </p>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
