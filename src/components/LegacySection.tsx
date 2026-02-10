import { Scale, Landmark, BookOpen, Route } from "lucide-react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const pillars = [
  {
    icon: Scale,
    title: "Law & Governance",
    text: "Roman law forms the foundation of legal systems across Europe and the Americas. Concepts like innocent until proven guilty originated here.",
  },
  {
    icon: Landmark,
    title: "Architecture",
    text: "The arch, the dome, concrete — Roman innovations are visible in every city. From the U.S. Capitol to St. Peter's Basilica.",
  },
  {
    icon: BookOpen,
    title: "Language & Literature",
    text: "Latin gave birth to Italian, French, Spanish, Portuguese, and Romanian. Roman literature still shapes Western thought.",
  },
  {
    icon: Route,
    title: "Engineering",
    text: "Roads, aqueducts, and sewers — Roman infrastructure was so advanced that some still functions two millennia later.",
  },
];

const LegacySection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="legacy" ref={sectionRef} className="relative py-32 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p data-gsap="fade-up" className="text-primary/70 tracking-[0.3em] uppercase text-sm mb-4">
            Still Standing
          </p>
          <h2 data-gsap="fade-up" data-gsap-delay="0.1" className="text-4xl md:text-6xl font-display font-bold text-foreground">
            The Eternal
            <br />
            <span className="text-gold-gradient italic">Legacy</span>
          </h2>
          <p data-gsap="fade-up" data-gsap-delay="0.2" className="text-muted-foreground max-w-2xl mx-auto mt-6 leading-relaxed">
            Rome fell, but its influence never did. The pillars of Western
            civilization rest on Roman foundations.
          </p>
        </div>

        <div data-gsap="stagger" className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="glass rounded-2xl p-8 gold-border-glow hover:bg-glass-bg/80 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors duration-300">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-foreground font-display text-xl mt-2 mb-3 group-hover:text-primary transition-colors duration-300">
                  {pillar.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {pillar.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default LegacySection;
