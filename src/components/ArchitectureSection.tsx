import colosseum from "@/assets/colosseum.jpg";
import romanBust from "@/assets/roman-bust.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const ArchitectureSection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="architecture" ref={sectionRef} className="relative py-32 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p data-gsap="fade-up" className="text-primary/70 tracking-[0.3em] uppercase text-sm mb-4">
            Built to Last
          </p>
          <h2 data-gsap="fade-up" data-gsap-delay="0.1" className="text-4xl md:text-6xl font-display font-bold text-foreground">
            Monuments of
            <br />
            <span className="text-gold-gradient italic">Eternity</span>
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Large image card */}
          <div data-gsap="scale-up" className="md:col-span-2 relative rounded-2xl overflow-hidden group h-[400px]">
            <img
              src={colosseum}
              alt="The Colosseum at golden hour"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute bottom-0 left-0 p-8">
              <span className="text-primary text-xs tracking-[0.3em] uppercase">
                Icon of Rome
              </span>
              <h3 className="text-foreground font-display text-3xl font-bold mt-1">
                The Colosseum
              </h3>
              <p className="text-muted-foreground text-sm mt-2 max-w-md">
                Holding 50,000 spectators, the Flavian Amphitheatre remains the
                largest ever built — a testament to Roman engineering genius.
              </p>
            </div>
          </div>

          {/* Bust card */}
          <div data-gsap="scale-up" data-gsap-delay="0.15" className="relative rounded-2xl overflow-hidden group h-[400px]">
            <img
              src={romanBust}
              alt="Roman emperor marble bust"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/30 to-transparent" />
            <div className="absolute bottom-0 left-0 p-6">
              <span className="text-primary text-xs tracking-[0.3em] uppercase">
                Power & Legacy
              </span>
              <h3 className="text-foreground font-display text-xl font-bold mt-1">
                The Emperors
              </h3>
            </div>
          </div>

          {/* Glass info cards */}
          <div data-gsap="stagger" className="contents">
            {[
              {
                num: "50,000",
                label: "Miles of Roads",
                desc: "Connecting every corner of the empire",
              },
              {
                num: "11",
                label: "Aqueducts",
                desc: "Bringing fresh water across vast distances",
              },
              {
                num: "2,000",
                label: "Years of Influence",
                desc: "Law, language, and culture endure",
              },
            ].map((card) => (
              <div
                key={card.label}
                className="glass rounded-2xl p-8 gold-border-glow hover:bg-glass-bg/80 transition-all duration-300"
              >
                <p className="text-primary font-display text-4xl font-bold">
                  {card.num}
                </p>
                <h4 className="text-foreground font-display text-lg mt-2">
                  {card.label}
                </h4>
                <p className="text-muted-foreground text-sm mt-1">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ArchitectureSection;
