const pillars = [
  {
    icon: "⚖️",
    title: "Law & Governance",
    text: "Roman law forms the foundation of legal systems across Europe and the Americas. Concepts like innocent until proven guilty originated here.",
  },
  {
    icon: "🏛️",
    title: "Architecture",
    text: "The arch, the dome, concrete — Roman innovations are visible in every city. From the U.S. Capitol to St. Peter's Basilica.",
  },
  {
    icon: "📜",
    title: "Language & Literature",
    text: "Latin gave birth to Italian, French, Spanish, Portuguese, and Romanian. Roman literature still shapes Western thought.",
  },
  {
    icon: "🛤️",
    title: "Engineering",
    text: "Roads, aqueducts, and sewers — Roman infrastructure was so advanced that some still functions two millennia later.",
  },
];

const LegacySection = () => {
  return (
    <section id="legacy" className="relative py-32 px-6 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-20">
          <p className="text-primary/70 tracking-[0.3em] uppercase text-sm mb-4">
            Still Standing
          </p>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-foreground">
            The Eternal
            <br />
            <span className="text-gold-gradient italic">Legacy</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6 leading-relaxed">
            Rome fell, but its influence never did. The pillars of Western
            civilization rest on Roman foundations.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="glass rounded-2xl p-8 gold-border-glow hover:bg-glass-bg/80 transition-all group"
            >
              <span className="text-4xl">{pillar.icon}</span>
              <h3 className="text-foreground font-display text-xl mt-4 mb-3 group-hover:text-primary transition-colors">
                {pillar.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed text-sm">
                {pillar.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LegacySection;
