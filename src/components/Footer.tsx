import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
  University: [
    { name: "About Us", href: "/about" },
    { name: "Faculty", href: "/faculty" },
    { name: "Events", href: "/events" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ],
  Academics: [
    { name: "Engineering", href: "/academics#engineering" },
    { name: "Business", href: "/academics#business" },
    { name: "Computer Science", href: "/academics#cs" },
    { name: "Law", href: "/academics#law" },
    { name: "Design", href: "/academics#design" },
  ],
  Admissions: [
    { name: "Apply Now", href: "/admissions" },
    { name: "Eligibility", href: "/admissions#eligibility" },
    { name: "Deadlines", href: "/admissions#deadlines" },
    { name: "Scholarships", href: "/admissions#scholarships" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#030303] border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-accent to-primary-accent-secondary flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <div>
                <div className="text-white/90 font-semibold text-lg tracking-tight">
                  Amity University
                </div>
                <div className="text-white/40 text-xs tracking-wide">Patna</div>
              </div>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed max-w-sm mb-6">
              Shaping the future through innovation, excellence, and a commitment to
              transformative education since 2005.
            </p>
            <div className="space-y-3">
              <a href="mailto:info@amity.edu" className="flex items-center gap-3 text-sm text-white/40 hover:text-white/70 transition-colors">
                <Mail size={14} /> info@amity.edu
              </a>
              <a href="tel:+911234567890" className="flex items-center gap-3 text-sm text-white/40 hover:text-white/70 transition-colors">
                <Phone size={14} /> +91 123 456 7890
              </a>
              <div className="flex items-center gap-3 text-sm text-white/40">
                <MapPin size={14} /> Rupaspur, Bailey Road, Patna, Bihar
              </div>
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white/70 font-medium text-sm tracking-wide uppercase mb-5">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/35 hover:text-white/70 transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/25">
            © {new Date().getFullYear()} Amity University Patna. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Twitter", "LinkedIn", "Instagram", "YouTube"].map((s) => (
              <a
                key={s}
                href="#"
                className="text-xs text-white/25 hover:text-white/50 transition-colors"
              >
                {s}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
