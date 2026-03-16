import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";

export const metadata: Metadata = {
  title: "Faculty | Amity University Patna",
  description: "Meet our distinguished professors and researchers.",
};

const facultyMembers = [
  { name: "Dr. Rajesh Kumar", role: "Professor & Dean", dept: "School of Engineering" },
  { name: "Prof. Priya Sharma", role: "Associate Professor", dept: "Amity Business School" },
  { name: "Dr. Amit Singh", role: "Assistant Professor", dept: "School of Computer Science" },
  { name: "Dr. Neha Verma", role: "Professor", dept: "Amity Law School" },
  { name: "Dr. Sanjay Gupta", role: "Dean of Research", dept: "School of Engineering" },
  { name: "Prof. Alok Mishra", role: "Associate Professor", dept: "School of Design" },
  { name: "Dr. Ananya Das", role: "Assistant Professor", dept: "Amity Business School" },
  { name: "Dr. Vikram Seth", role: "Professor", dept: "School of Computer Science" },
];

export default function FacultyPage() {
  return (
    <div>
      <PageHero
        label="Faculty"
        title="Minds That Shape The Future."
        description="Our faculty comprises distinguished academicians from top global institutions and seasoned industry professionals."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-20 pb-32">
        <div className="max-w-7xl mx-auto">
          {/* Filter Bar Placeholder */}
          <div className="flex flex-wrap gap-4 mb-16 pb-8 border-b border-white/[0.04]">
            <button className="px-5 py-2 rounded-full text-sm bg-white/10 text-white font-medium">All Departments</button>
            <button className="px-5 py-2 rounded-full text-sm bg-transparent border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all">Engineering</button>
            <button className="px-5 py-2 rounded-full text-sm bg-transparent border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all">Business</button>
            <button className="px-5 py-2 rounded-full text-sm bg-transparent border border-white/10 text-white/60 hover:text-white hover:border-white/30 transition-all">Computer Science</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {facultyMembers.map((faculty, i) => (
              <div key={i} className="glass-card group cursor-pointer overflow-hidden p-0 border border-white/[0.06] hover:border-primary-accent/40 bg-white/[0.02]">
                <div className="aspect-square bg-gradient-to-br from-white/[0.02] to-white/[0.05] relative">
                  <div className="absolute inset-0 flex items-center justify-center text-white/20 group-hover:text-primary-accent/40 transition-colors">
                    <span className="text-xs uppercase tracking-widest">Photo</span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-white/90 group-hover:text-white transition-colors">
                    {faculty.name}
                  </h3>
                  <p className="text-sm text-primary-accent mt-1 mb-3">{faculty.role}</p>
                  <p className="text-xs text-white/40 uppercase tracking-wide">{faculty.dept}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
