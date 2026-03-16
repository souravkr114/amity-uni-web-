"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BookOpen, Microscope, Users, Award } from "lucide-react";
import SectionWrapper from "@/components/SectionWrapper";
import SectionHeading from "@/components/SectionHeading";
import Button from "@/components/Button";
import StatsCounter from "@/components/StatsCounter";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <div className="overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
        {/* Abstract Sculpture Background */}
        <motion.div 
          style={{ y: y1, opacity }}
          className="absolute inset-0 z-0 flex items-center justify-center"
        >
          <div className="relative w-[120vw] h-[120vh] md:w-[80vw] md:h-[100vh]">
            <Image
              src="/media/hero-sculpture.jpeg"
              alt="Abstract flowing white sculpture representing innovation"
              fill
              className="object-cover object-center animate-float opacity-40 mix-blend-screen"
              priority
            />
            {/* Gradients to blend edges into black space */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary-bg via-transparent to-primary-bg" />
            <div className="absolute inset-0 bg-gradient-to-r from-primary-bg via-transparent to-primary-bg" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(5,5,5,0.8)_80%)]" />
          </div>
        </motion.div>

        {/* Hero Content */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-sm md:text-base font-medium uppercase tracking-[0.3em] text-primary-accent mb-6">
              A New Era of Excellence
            </p>
            <h1 className="text-hero font-bold tracking-tight text-white mb-6 leading-none">
              Amity University
              <br />
              <span className="text-white/60">Patna</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/50 max-w-2xl mx-auto mb-12 font-light tracking-wide">
              Where innovation meets education. Build your future at a world-class institution designed for tomorrow&apos;s leaders.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6">
              <Button href="/academics" size="lg" className="w-full sm:w-auto">
                Explore Programs
              </Button>
              <Button href="/admissions" variant="secondary" size="lg" className="w-full sm:w-auto">
                Apply Now <ArrowRight size={18} />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-[1px] h-12 bg-white/20 relative overflow-hidden">
            <motion.div 
              animate={{ y: [0, 48, 48] }}
              transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
              className="absolute top-0 w-full h-1/2 bg-white/60"
            />
          </div>
        </motion.div>
      </section>

      {/* STATS SECTION */}
      <SectionWrapper className="bg-primary-bg-secondary relative border-y border-white/[0.04] py-20 md:py-32">
        <div className="max-w-7xl mx-auto">
          <StatsCounter />
        </div>
      </SectionWrapper>

      {/* ACADEMICS PREVIEW */}
      <SectionWrapper>
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            label="Academics"
            title="World-Class Programs"
            description="Discover our diverse range of undergraduate and postgraduate programs designed with industry leaders."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
            {[
              { title: "Engineering", icon: Microscope, desc: "B.Tech, M.Tech in cutting-edge specializations." },
              { title: "Business", icon: Users, desc: "BBA, MBA with global immersion programs." },
              { title: "Computer Science", icon: BookOpen, desc: "AI, Machine Learning, and Cyber Security." },
            ].map((prog) => (
              <motion.div
                key={prog.title}
                whileHover={{ y: -6 }}
                className="glass-card p-8 group relative overflow-hidden"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary-accent/0 to-primary-accent/0 group-hover:from-primary-accent/5 group-hover:to-transparent transition-all duration-500" />
                
                <div className="w-14 h-14 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center mb-6 text-white/80 group-hover:text-primary-accent transition-colors">
                  <prog.icon size={24} />
                </div>
                <h3 className="text-2xl font-semibold text-white/90 mb-3">{prog.title}</h3>
                <p className="text-white/50 leading-relaxed mb-6">{prog.desc}</p>
                <Link href={`/academics#${prog.title.toLowerCase().replace(' ', '-')}`} className="inline-flex items-center gap-2 text-sm font-medium text-white/70 group-hover:text-white group-hover:gap-3 transition-all">
                  Learn more <ArrowRight size={16} />
                </Link>
              </motion.div>
            ))}
          </div>
          
          <div className="mt-16 text-center">
            <Button href="/academics" variant="ghost">View All Departments</Button>
          </div>
        </div>
      </SectionWrapper>

      {/* RESEARCH & INNOVATION (Parallax Preview) */}
      <section className="relative py-32 md:py-48 overflow-hidden min-h-[80vh] flex items-center">
        <motion.div style={{ y: y2 }} className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 to-purple-900/10" />
          <div className="absolute inset-0 bg-[#050505] mix-blend-multiply opacity-80" />
          {/* We'll use a placeholder colored div with grid for the parallax background */}
          <div className="absolute inset-0 min-[20px] bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:40px_40px] opacity-[0.03]" />
        </motion.div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <SectionHeading
              align="left"
              label="Innovation"
              title="Pioneering Research that Shapes the Future."
              description="Our state-of-the-art incubation centers and laboratories are producing patents and research papers that influence global technology trends."
            />
            <ul className="space-y-4 mb-10">
              {['AI & Robotics Lab', 'Renewable Energy Research', 'Quantum Computing Initative'].map((item) => (
                <li key={item} className="flex items-center gap-3 text-white/70">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-accent" />
                  {item}
                </li>
              ))}
            </ul>
            <Button href="/research">Explore Research Areas</Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <motion.div className="glass-card aspect-square rounded-2xl flex items-center justify-center border-white/[0.08]">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">120+</div>
                <div className="text-sm text-white/50">Patents Filed</div>
              </div>
            </motion.div>
            <motion.div className="glass-card aspect-square mt-8 rounded-2xl flex items-center justify-center border-white/[0.08]">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-2">50+</div>
                <div className="text-sm text-white/50">Govt Grants</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CAMPUS TEASER */}
      <SectionWrapper className="bg-primary-bg-secondary border-t border-white/[0.04]">
        <div className="max-w-7xl mx-auto text-center">
          <Award className="w-12 h-12 text-primary-accent mx-auto mb-6" />
          <h2 className="text-section font-semibold text-white/90 mb-6">A Campus Built for Excellence</h2>
          <p className="text-xl text-white/50 max-w-2xl mx-auto mb-10">
            Experience a vibrantly global campus life with world-class sports facilities, 100+ student clubs, and cultural festivals.
          </p>
          <Button href="/campus-life" variant="secondary">Experience Campus Life</Button>
        </div>
      </SectionWrapper>
    </div>
  );
}
