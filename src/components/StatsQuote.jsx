import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function StatsQuote() {
  const sectionRef = useRef(null);
  const numbersRef = useRef([]);
  const quoteRef = useRef(null);

  useEffect(() => {
    /* ================= COUNT UP (ON SCROLL) ================= */
    numbersRef.current.forEach((el) => {
      const target = +el.dataset.target;

      gsap.fromTo(
        el,
        { innerText: 0 },
        {
          innerText: target,
          duration: 2,
          ease: "power3.out",
          snap: { innerText: 1 },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
            once: true,
          },
        }
      );
    });

    /* ================= QUOTE WORD COLOR FILL ================= */
    const words = quoteRef.current.querySelectorAll(".word");

    gsap.fromTo(
      words,
      {
        opacity: 0,
        color: "transparent",
      },
      {
        opacity: 1,
        color: (i, el) =>
          el.classList.contains("highlight")
            ? "#c084fc" // purple
            : "#ffffff",
        stagger: 0.08,
        ease: "power2.out",
        scrollTrigger: {
          trigger: quoteRef.current,
          start: "top 80%",
          end: "top 30%",
          scrub: true, // 🔥 smooth color fill on scroll
        },
      }
    );
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-screen min-h-screen overflow-hidden
      bg-gradient-to-br from-[#12001e] via-[#2b0a3d] to-[#1a002a]
      text-white"
    >
      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-12 px-10 pt-20 md:px-20">
        {[
          { value: 5, label: "Years of Experience" },
          { value: 100, label: "Projects Delivered" },
          { value: 15, label: "Creative Team Members" },
          { value: 100, label: "Happy Clients" },
        ].map((item, i) => (
          <div key={i}>
            <h2 className="text-5xl font-extrabold">
              <span
                ref={(el) => (numbersRef.current[i] = el)}
                data-target={item.value}
              >
                0
              </span>
              <span className="ml-1">+</span>
            </h2>
            <p className="mt-2 text-white/70">{item.label}</p>
          </div>
        ))}
      </div>

      {/* ================= QUOTE ================= */}
      <div
        ref={quoteRef}
        className="px-10 mt-28 md:px-20 max-w-6xl
        text-[42px] md:text-[78px]
        font-extrabold leading-tight"
      >
        {splitWords(
          `"Great code doesn’t care about geography — neither do we."`
        )}
      </div>
    </section>
  );
}

/* ================= WORD SPLITTER ================= */
function splitWords(text) {
  return text.split(" ").map((word, i) => (
    <span key={i} className="inline-block mr-3">
      <span
        className={`word inline-block ${
          word.includes("geography") ? "highlight" : ""
        }`}
        style={{ color: "transparent" }}
      >
        {word}
      </span>
    </span>
  ));
}
