import { Metadata } from "next";
import PageHero from "@/components/PageHero";
import SectionWrapper from "@/components/SectionWrapper";
import { Calendar, MapPin, Clock } from "lucide-react";
import Button from "@/components/Button";

export const metadata: Metadata = {
  title: "Events | Amity University Patna",
  description: "Discover upcoming events, guest lectures, and cultural festivals.",
};

const events = [
  {
    title: "Global Tech Symposium 2026",
    date: "April 15-16, 2026",
    time: "09:00 AM - 05:00 PM",
    location: "Main Auditorium",
    category: "Academic",
    description: "A two-day symposium featuring keynote speeches from leading AI researchers and industry pioneers from Silicon Valley.",
  },
  {
    title: "Amity Youth Fest",
    date: "May 5-7, 2026",
    time: "10:00 AM - 10:00 PM",
    location: "University Campus",
    category: "Cultural",
    description: "The biggest cultural extravaganza in the region, featuring music concerts, dance competitions, and art exhibitions.",
  },
  {
    title: "Startup Pitch Deck 3.0",
    date: "May 20, 2026",
    time: "02:00 PM - 06:00 PM",
    location: "Innovation Hub",
    category: "Business",
    description: "Watch our student entrepreneurs pitch their groundbreaking startup ideas to a panel of top venture capitalists.",
  },
  {
    title: "International Law Conclave",
    date: "June 10, 2026",
    time: "10:00 AM - 04:00 PM",
    location: "Moot Court Hall",
    category: "Academic",
    description: "Discussions on emerging trends in international trade law and digital privacy regulations.",
  },
];

export default function EventsPage() {
  return (
    <div>
      <PageHero
        label="Events"
        title="Where Ideas Converge."
        description="Join us for thought-provoking lectures, vibrant cultural festivals, and industry-leading symposiums."
      />

      <SectionWrapper className="bg-primary-bg-secondary pt-10 pb-32">
        <div className="max-w-5xl mx-auto space-y-8">
          {events.map((event, i) => (
            <div key={i} className="glass-card p-6 md:p-8 flex flex-col md:flex-row gap-8 relative overflow-hidden group">
              {/* Date Box */}
              <div className="md:w-48 flex-shrink-0 flex flex-col items-center justify-center p-6 bg-white/[0.02] border border-white/[0.04] rounded-xl group-hover:bg-primary-accent/10 group-hover:border-primary-accent/20 transition-all duration-300">
                <Calendar className="text-primary-accent mb-3" size={28} />
                <div className="text-white/90 text-center font-medium leading-snug">
                  {event.date.split(",")[0]}
                  <br />
                  <span className="text-white/40 text-sm font-normal">{event.date.split(",")[1]}</span>
                </div>
              </div>

              {/* Content */}
              <div className="flex-grow flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-3 py-1 rounded-full bg-white/[0.05] text-white/70 text-xs font-medium tracking-wide">
                    {event.category}
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-white/90 mb-3 group-hover:text-white transition-colors">
                  {event.title}
                </h3>
                <p className="text-white/50 mb-6 leading-relaxed">
                  {event.description}
                </p>
                <div className="flex flex-wrap gap-6 mt-auto">
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <Clock size={16} /> {event.time}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/40">
                    <MapPin size={16} /> {event.location}
                  </div>
                </div>
              </div>
              
              {/* Action */}
              <div className="md:self-center">
                 <Button variant="secondary" size="sm" className="w-full md:w-auto mt-4 md:mt-0 opacity-100 md:opacity-0 group-hover:opacity-100 transition-opacity">
                   Register
                 </Button>
              </div>
            </div>
          ))}

          <div className="pt-12 text-center">
            <Button variant="ghost">Load More Events</Button>
          </div>
        </div>
      </SectionWrapper>
    </div>
  );
}
