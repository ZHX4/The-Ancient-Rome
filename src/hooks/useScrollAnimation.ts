import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const elements = ref.current.querySelectorAll("[data-gsap]");

    elements.forEach((el) => {
      const type = el.getAttribute("data-gsap");
      const delay = parseFloat(el.getAttribute("data-gsap-delay") || "0");
      const duration = parseFloat(el.getAttribute("data-gsap-duration") || "1");

      const defaults = {
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "bottom 20%",
          toggleActions: "play none none none",
        },
        duration,
        delay,
        ease: "power3.out",
      };

      switch (type) {
        case "fade-up":
          gsap.fromTo(el, { opacity: 0, y: 60 }, { ...defaults, opacity: 1, y: 0 });
          break;
        case "fade-in":
          gsap.fromTo(el, { opacity: 0 }, { ...defaults, opacity: 1 });
          break;
        case "fade-left":
          gsap.fromTo(el, { opacity: 0, x: -60 }, { ...defaults, opacity: 1, x: 0 });
          break;
        case "fade-right":
          gsap.fromTo(el, { opacity: 0, x: 60 }, { ...defaults, opacity: 1, x: 0 });
          break;
        case "scale-up":
          gsap.fromTo(el, { opacity: 0, scale: 0.9 }, { ...defaults, opacity: 1, scale: 1 });
          break;
        case "stagger":
          const children = el.children;
          gsap.fromTo(
            children,
            { opacity: 0, y: 40 },
            {
              ...defaults,
              scrollTrigger: { ...defaults.scrollTrigger, trigger: el },
              opacity: 1,
              y: 0,
              stagger: 0.15,
            }
          );
          break;
        case "line-grow":
          gsap.fromTo(
            el,
            { scaleY: 0 },
            { ...defaults, scaleY: 1, transformOrigin: "top center" }
          );
          break;
        case "counter":
          // handled separately
          break;
      }
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
};

export const useParallax = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;

    const elements = ref.current.querySelectorAll("[data-parallax]");

    elements.forEach((el) => {
      const speed = parseFloat(el.getAttribute("data-parallax") || "0.2");
      gsap.to(el, {
        yPercent: speed * 100,
        ease: "none",
        scrollTrigger: {
          trigger: el.parentElement,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return ref;
};
