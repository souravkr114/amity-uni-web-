import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import { CheckCircle2, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Admissions | Amity University Patna",
  description: "Begin your journey. Apply to Amity University Patna today.",
};

const steps = [
  {
    step: "01",
    title: "Eligibility Check",
    description: "Review the specific entry requirements for your desired program, including minimum grades and prerequisite subjects.",
  },
  {
    step: "02",
    title: "Online Application",
    description: "Complete the comprehensive digital application form. You'll need to provide academic transcripts and personal statements.",
  },
  {
    step: "03",
    title: "Entrance Test / Interview",
    description: "Shortlisted candidates will be invited for the Amity Written Test and a personal interview with faculty.",
  },
  {
    step: "04",
    title: "Final Selection",
    description: "Receive your offer letter and complete the enrollment process by submitting final documents and fee payment.",
  },
];

const dates = [
  { event: "Early Action Deadline", date: "December 15, 2026" },
  { event: "Regular Decision", date: "February 28, 2027" },
  { event: "Entrance Exams Begin", date: "April 10, 2027" },
  { event: "Fall Semester Starts", date: "August 20, 2027" },
];

export default function AdmissionsPage() {
  return (
    <div>
      <PageHero
        label="Admissions"
        title="Your Future Starts Here."
        description="We are looking for brilliant minds, eager innovators, and driven leaders. Join a community that challenges the status quo."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-20 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5 relative">
            <div className="sticky top-32">
              <h2 className="text-3xl md:text-4xl font-semibold text-white/90 tracking-tight mb-6">
                The Application Journey
              </h2>
              <p className="text-lg text-white/50 leading-relaxed mb-10">
                Our admissions process is designed to be holistic, evaluating you not just on academics, but on your potential to make an impact.
              </p>
              
              <div className="p-8 rounded-2xl bg-white/[0.03] border border-white/[0.06] mb-8">
                <h3 className="text-xl font-medium text-white mb-6">Important Dates</h3>
                <ul className="space-y-4">
                  {dates.map((d, i) => (
                    <li key={i} className="flex justify-between items-center border-b border-white/[0.04] pb-4 last:border-0 last:pb-0">
                      <span className="text-sm text-white/60">{d.event}</span>
                      <span className="text-sm font-medium text-white/90">{d.date}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button size="lg" className="w-full justify-center">
                Start Application <ArrowRight size={18} />
              </Button>
            </div>
          </div>

          <div className="lg:col-span-1" />

          <div className="lg:col-span-6 space-y-8">
            {steps.map((step, idx) => (
              <div key={idx} className="glass-card p-8 md:p-10 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-primary-accent to-transparent opacity-50 group-hover:opacity-100 transition-opacity" />
                
                <h3 className="text-6xl font-black text-white/[0.03] absolute -right-4 -bottom-4 group-hover:text-primary-accent/[0.05] transition-colors duration-500 pointer-events-none">
                  {step.step}
                </h3>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-accent font-semibold">
                    {step.step}
                  </div>
                  <h4 className="text-2xl font-semibold text-white/90">{step.title}</h4>
                </div>
                
                <p className="text-white/50 leading-relaxed relative z-10 pl-14">
                  {step.description}
                </p>
              </div>
            ))}

            <div className="mt-12 p-8 rounded-2xl border border-white/[0.08] bg-gradient-to-br from-white/[0.02] to-transparent">
              <h4 className="flex items-center gap-3 text-lg font-medium text-white mb-4">
                <CheckCircle2 className="text-primary-accent-secondary" /> Required Documents
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-white/60">
                <li>• Official Transcripts</li>
                <li>• Standardized Test Scores</li>
                <li>• Letter of Recommendation</li>
                <li>• Personal Essay</li>
                <li>• Valid ID Proof</li>
                <li>• Passport Size Photos</li>
              </ul>
            </div>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
