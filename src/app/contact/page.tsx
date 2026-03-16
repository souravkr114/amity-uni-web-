"use client";

import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import Button from "@/components/Button";
import { MapPin, Phone, Mail } from "lucide-react";

export default function ContactPage() {
  return (
    <div>
      <PageHero
        label="Contact"
        title="Let's Start a Conversation."
        description="Whether you're a prospective student, a potential partner, or an alumnus, we're here to answer your questions."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-10 pb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          
          {/* Contact Info & Map */}
          <div>
            <h2 className="text-3xl font-semibold text-white/90 mb-8">Get In Touch</h2>
            <div className="space-y-8 mb-12">
              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-accent flex-shrink-0">
                  <MapPin size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white/90">Main Campus</h4>
                  <p className="text-white/50 leading-relaxed mt-1">
                    Amity University Campus<br />
                    Bailey Road, Rupaspur<br />
                    Patna, Bihar 801503
                  </p>
                </div>
              </div>
              
              <div className="flex gap-4 flex-wrap sm:flex-nowrap">
                <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-accent flex-shrink-0">
                  <Phone size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white/90">Admissions Helpline</h4>
                  <p className="text-white/50 leading-relaxed mt-1">+91 123 456 7890</p>
                  <p className="text-white/50 leading-relaxed">+91 098 765 4321</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-12 h-12 rounded-full bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-primary-accent flex-shrink-0">
                  <Mail size={20} />
                </div>
                <div>
                  <h4 className="text-lg font-medium text-white/90">Email Us</h4>
                  <p className="text-white/50 leading-relaxed mt-1">admissions@amity.edu (Admissions)</p>
                  <p className="text-white/50 leading-relaxed">info@amity.edu (General Info)</p>
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="w-full aspect-video rounded-2xl bg-white/[0.02] border border-white/[0.05] relative overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjMDcwNzExIiAvPgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iIzFFMUUxRSIgc3Ryb2tlLXdpZHRoPSIwLjUiIC8+Cjwvc3ZnPg==')] mix-blend-screen" />
              <div className="text-center relative z-10">
                <MapPin className="text-primary-accent mx-auto mb-2 opacity-50" size={32} />
                <span className="text-white/40 uppercase tracking-widest text-xs font-medium">Interactive Map Embed</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-primary-bg via-transparent to-transparent opacity-80" />
            </div>
          </div>

          {/* Contact Form */}
          <div className="glass-card p-8 md:p-12 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary-accent opacity-10 blur-[80px] -translate-y-1/2 translate-x-1/2 group-hover:opacity-20 transition-opacity duration-700" />
            
            <h3 className="text-2xl font-semibold text-white/90 mb-2">Send a Message</h3>
            <p className="text-white/50 mb-8">Fill out the form below and our team will get back to you within 24 hours.</p>

            <form className="space-y-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="firstName" className="text-sm font-medium text-white/70">First Name</label>
                  <input type="text" id="firstName" className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-primary-accent/50 rounded-xl px-4 py-3 text-white placeholder:text-white/20 outline-none transition-all" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="lastName" className="text-sm font-medium text-white/70">Last Name</label>
                  <input type="text" id="lastName" className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-primary-accent/50 rounded-xl px-4 py-3 text-white placeholder:text-white/20 outline-none transition-all" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-white/70">Email Address</label>
                <input type="email" id="email" className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-primary-accent/50 rounded-xl px-4 py-3 text-white placeholder:text-white/20 outline-none transition-all" placeholder="john@example.com" />
              </div>

              <div className="space-y-2">
                <label htmlFor="subject" className="text-sm font-medium text-white/70">Subject</label>
                <select id="subject" className="w-full bg-[#0d0d10] border border-white/[0.08] focus:border-primary-accent/50 rounded-xl px-4 py-3 text-white/90 outline-none transition-all appearance-none cursor-pointer">
                  <option>Admissions Inquiry</option>
                  <option>Campus Tour</option>
                  <option>Partnership/Corporate</option>
                  <option>Alumni Relations</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label htmlFor="message" className="text-sm font-medium text-white/70">Message</label>
                <textarea id="message" rows={4} className="w-full bg-white/[0.03] border border-white/[0.08] focus:border-primary-accent/50 rounded-xl px-4 py-3 text-white placeholder:text-white/20 outline-none transition-all resize-none" placeholder="How can we help you?"></textarea>
              </div>

              <Button type="submit" size="lg" className="w-full justify-center mt-4">
                Send Message
              </Button>
            </form>
          </div>

        </div>
      </SectionWrapper>
    </div>
  );
}
