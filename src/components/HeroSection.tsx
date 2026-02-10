import { useEffect, useRef } from "react";
import gsap from "gsap";

const HeroSection = () => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load UnicornStudio script
    const script = document.createElement("script");
    script.src =
      "https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v2.0.5/dist/unicornStudio.umd.js";
    script.onload = () => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => {
          (window as any).UnicornStudio?.init();
        });
      } else {
        (window as any).UnicornStudio?.init();
      }
    };
    (document.head || document.body).appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  useEffect(() => {
    if (!heroRef.current) return;

    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    tl.fromTo(
      heroRef.current.querySelector(".hero-subtitle"),
      { opacity: 0, y: 20, letterSpacing: "0.2em" },
      { opacity: 1, y: 0, letterSpacing: "0.4em", duration: 1, delay: 0.3 }
    )
      .fromTo(
        heroRef.current.querySelector(".hero-title"),
        { opacity: 0, y: 40, clipPath: "inset(100% 0 0 0)" },
        { opacity: 1, y: 0, clipPath: "inset(0% 0 0 0)", duration: 1.2 },
        "-=0.5"
      )
      .fromTo(
        heroRef.current.querySelector(".hero-desc"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.6"
      )
      .fromTo(
        heroRef.current.querySelector(".hero-cta"),
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.6 },
        "-=0.4"
      )
      .fromTo(
        heroRef.current.querySelector(".hero-stats"),
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8 },
        "-=0.3"
      );

    // Nav animation
    gsap.fromTo(
      heroRef.current.querySelector("nav"),
      { opacity: 0, y: -20 },
      { opacity: 1, y: 0, duration: 0.8, delay: 0.1, ease: "power2.out" }
    );
  }, []);

  return (
    <section ref={heroRef} className="relative min-h-screen w-full overflow-hidden">
      {/* UnicornStudio Background */}
      <div className="absolute inset-0 z-0">
        <div
          data-us-project="FC4jDh9pTJ5SQFbptRSn"
          style={{ width: "100%", height: "100%" }}
        />
      </div>

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 z-[1] bg-background/40" />

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 lg:px-16">
        <div className="flex items-center gap-2">
          <span className="text-gold-gradient text-2xl font-display font-bold tracking-wider">
            ROMA
          </span>
          <span className="text-muted-foreground text-sm font-body tracking-widest uppercase">
            Aeterna
          </span>
        </div>
        <div className="hidden md:flex items-center gap-8">
          {["History", "Architecture", "Legacy", "Gallery"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-foreground/70 hover:text-primary transition-colors duration-300 text-sm tracking-wider uppercase font-body"
            >
              {item}
            </a>
          ))}
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-88px)] px-6 text-center">
        <p className="hero-subtitle text-primary/80 tracking-[0.4em] uppercase text-sm mb-6 opacity-0">
          The Eternal City
        </p>
        <h1 className="hero-title text-5xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.9] mb-8 opacity-0">
          <span className="text-foreground">The Glory of</span>
          <br />
          <span className="text-gold-gradient italic">Ancient Rome</span>
        </h1>
        <p className="hero-desc max-w-xl text-muted-foreground text-lg leading-relaxed mb-10 opacity-0">
          From a humble settlement on the banks of the Tiber to the greatest
          empire the world has ever known — discover the civilization that shaped
          our world.
        </p>

        {/* Glass CTA */}
        <div className="hero-cta glass gold-border-glow rounded-full px-8 py-4 flex items-center gap-4 cursor-pointer hover:bg-glass-bg/80 transition-all duration-300 opacity-0">
          <span className="text-primary font-display text-sm tracking-wider">
            Begin the Journey
          </span>
          <svg
            className="w-4 h-4 text-primary"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>

        {/* Stats bar */}
        <div className="hero-stats absolute bottom-12 left-1/2 -translate-x-1/2 glass rounded-2xl px-8 py-5 flex items-center gap-8 md:gap-12 opacity-0">
          {[
            { value: "753 BC", label: "Founded" },
            { value: "1M+", label: "Citizens at Peak" },
            { value: "5M km²", label: "Empire Size" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-primary font-display text-lg md:text-xl font-bold">
                {stat.value}
              </p>
              <p className="text-muted-foreground text-xs tracking-wider uppercase">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
