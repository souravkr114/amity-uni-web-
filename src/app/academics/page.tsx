import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";
import { Code, Briefcase, Microscope, Scale, PenTool, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Academics | Amity University Patna",
  description: "Explore our world-class undergraduate and postgraduate programs.",
};

const departments = [
  {
    id: "engineering",
    title: "School of Engineering & Technology",
    icon: Microscope,
    description: "Pioneering education in future technologies with state-of-the-art laboratories and industry-aligned curriculum.",
    programs: ["B.Tech Computer Science", "B.Tech Mechanical", "M.Tech AI & Data Science"],
    careerOutcomes: ["Software Engineer", "Systems Architect", "Data Scientist"],
  },
  {
    id: "business",
    title: "Amity Business School",
    icon: Briefcase,
    description: "Developing future business leaders through rigorous academics, global exposure, and corporate partnerships.",
    programs: ["BBA", "MBA Finance", "MBA Marketing"],
    careerOutcomes: ["Financial Analyst", "Marketing Director", "Management Consultant"],
  },
  {
    id: "cs",
    title: "School of Computer Science",
    icon: Code,
    description: "Empowering developers and innovators with deep knowledge of algorithms, AI, and modern software engineering.",
    programs: ["BCA", "MCA", "Ph.D. Computer Science"],
    careerOutcomes: ["Full Stack Developer", "AI Engineer", "Cybersecurity Expert"],
  },
  {
    id: "law",
    title: "Amity Law School",
    icon: Scale,
    description: "Molding outstanding legal professionals with a deep understanding of constitutional, corporate, and international law.",
    programs: ["BA LLB (Hons)", "BBA LLB (Hons)", "LLM"],
    careerOutcomes: ["Corporate Lawyer", "Legal Advisor", "Litigator"],
  },
  {
    id: "design",
    title: "School of Design",
    icon: PenTool,
    description: "Where creativity meets functionality. Learn to design products, spaces, and digital experiences that matter.",
    programs: ["B.Des Fashion", "B.Des Interior", "B.Des Animation"],
    careerOutcomes: ["UX/UI Designer", "Fashion Designer", "Interior Architect"],
  },
];

export default function AcademicsPage() {
  return (
    <div>
      <PageHero
        label="Academics"
        title="Knowledge That Powers The Future."
        description="Our programs are developed in collaboration with global industry leaders, ensuring our graduates are ready to solve tomorrow's challenges."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-20 pb-32 border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            title="Our Departments"
            description="Explore our specialized schools, each dedicated to extreme academic excellence and practical innovation."
          />

          <div className="flex flex-col gap-16 md:gap-24 mt-20">
            {departments.map((dept, idx) => (
              <div
                key={dept.id}
                id={dept.id}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center scroll-mt-32 ${
                  idx % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Visual side */}
                <div className={`glass-card aspect-video lg:aspect-square flex items-center justify-center relative overflow-hidden group ${
                  idx % 2 !== 0 ? "lg:order-last" : ""
                }`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/[0.03] to-primary-accent-secondary/[0.03] group-hover:from-primary-accent/[0.08] group-hover:to-primary-accent-secondary/[0.08] transition-colors duration-700" />
                  <dept.icon size={80} className="text-white/20 group-hover:text-primary-accent transition-all duration-700 group-hover:scale-110" />
                </div>

                {/* Content side */}
                <div>
                  <h3 className="text-3xl md:text-4xl font-semibold text-white/90 mb-6 tracking-tight">
                    {dept.title}
                  </h3>
                  <p className="text-lg text-white/50 leading-relaxed mb-10">
                    {dept.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-10">
                    <div>
                      <h4 className="text-sm font-medium text-white/70 uppercase tracking-wider mb-4 border-b border-white/[0.06] pb-2">
                        Key Programs
                      </h4>
                      <ul className="space-y-3">
                        {dept.programs.map((prog) => (
                          <li key={prog} className="text-white/50 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-accent" />
                            {prog}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-white/70 uppercase tracking-wider mb-4 border-b border-white/[0.06] pb-2">
                        Career Outcomes
                      </h4>
                      <ul className="space-y-3">
                        {dept.careerOutcomes.map((career) => (
                          <li key={career} className="text-white/50 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-accent-secondary" />
                            {career}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <Link
                    href="/admissions"
                    className="inline-flex items-center gap-2 text-sm font-medium text-white/80 hover:text-white transition-colors group"
                  >
                    Apply to {dept.title.split(" ")[0]} <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
