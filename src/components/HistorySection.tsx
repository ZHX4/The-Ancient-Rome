import romanForum from "@/assets/roman-forum.jpg";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

const timeline = [
  {
    year: "753 BC",
    title: "The Founding",
    text: "Legend tells of Romulus and Remus, twin brothers raised by a she-wolf. Romulus founded the city on the Palatine Hill, marking the dawn of one of history's greatest civilizations.",
  },
  {
    year: "509 BC",
    title: "The Republic",
    text: "The overthrow of the last king gave birth to the Roman Republic — a revolutionary system of governance with elected senators, consuls, and the voice of the people.",
  },
  {
    year: "27 BC",
    title: "The Empire",
    text: "Augustus became the first Emperor, ushering in the Pax Romana — two centuries of unprecedented peace, prosperity, and cultural flourishing across the Mediterranean.",
  },
  {
    year: "476 AD",
    title: "The Fall",
    text: "The Western Empire fell to Germanic tribes, but Rome's legacy — its laws, language, architecture, and philosophy — endured to shape the modern world forever.",
  },
];

const HistorySection = () => {
  const sectionRef = useScrollAnimation();

  return (
    <section id="history" ref={sectionRef} className="relative py-32 px-6 lg:px-16">
      {/* Background image with overlay */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          src={romanForum}
          alt="Roman Forum ruins"
          className="w-full h-full object-cover opacity-15"
          loading="lazy"
          data-parallax="-0.15"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p
            data-gsap="fade-up"
            className="text-primary/70 tracking-[0.3em] uppercase text-sm mb-4"
          >
            Through the Ages
          </p>
          <h2 data-gsap="fade-up" data-gsap-delay="0.1" className="text-4xl md:text-6xl font-display font-bold text-foreground">
            A Thousand Years
            <br />
            <span className="text-gold-gradient italic">of History</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div
            data-gsap="line-grow"
            data-gsap-duration="1.5"
            className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/30 to-transparent"
          />

          <div className="space-y-16">
            {timeline.map((item, i) => (
              <div
                key={item.year}
                className={`relative flex flex-col md:flex-row items-start gap-8 ${
                  i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-8 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1/2 mt-2 gold-glow" />

                {/* Content card */}
                <div
                  data-gsap={i % 2 === 0 ? "fade-right" : "fade-left"}
                  data-gsap-delay={`${i * 0.1}`}
                  className={`ml-16 md:ml-0 md:w-[calc(50%-2rem)] glass rounded-2xl p-8 gold-border-glow ${
                    i % 2 === 0 ? "md:mr-auto md:pr-12" : "md:ml-auto md:pl-12"
                  }`}
                >
                  <span className="text-primary font-display text-2xl font-bold">
                    {item.year}
                  </span>
                  <h3 className="text-foreground font-display text-xl mt-2 mb-3">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed text-sm">
                    {item.text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HistorySection;
