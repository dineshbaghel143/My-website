import React, { useEffect, useState } from "react";
import { testimonials } from "../data/testimonials";

const AUTO_DELAY = 6000;

const Testimonials = () => {
  const [active, setActive] = useState(0);

  // 🔹 Auto slide
  useEffect(() => {
    const timer = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, AUTO_DELAY);
    return () => clearInterval(timer);
  }, []);

  const next = () =>
    setActive((prev) => (prev + 1) % testimonials.length);

  return (
    <section className="w-full min-h-screen flex text-white">
      
      {/* LEFT PANEL */}
      <div className="w-1/2 bg-gradient-to-b from-[#12001f] to-[#2a0038] px-16 py-20 flex flex-col justify-between">
        
        <div>
          <p className="text-sm opacity-80">What they say</p>

          <h2 className="text-6xl font-bold mt-6 leading-tight text-white/20">
            Nice words <br /> from Good <br /> people
          </h2>
        </div>

        {/* TRUST */}
        <div>
          <div className="flex items-center gap-3">
            {testimonials.map((t, i) => (
              <img
                key={i}
                src={t.photo}
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
            ))}
            <div className="px-3 py-1 rounded-full bg-pink-600 text-sm">
              50+
            </div>
          </div>

          <div className="flex text-yellow-400 mt-3">★★★★★</div>
          <p className="text-sm opacity-80">
            Trusted by clients worldwide
          </p>
        </div>

        {/* THUMB SLIDER */}
        <div className="flex gap-4">
          {testimonials.map((t, i) => (
            <button
              key={t.id}
              onClick={() => setActive(i)}
              className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                active === i
                  ? "border-pink-500"
                  : "border-transparent"
              }`}
            >
              <img
                src={t.photo}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      {/* RIGHT PANEL */}
      <div className="w-1/2 bg-[#8c0068] px-16 py-20 flex flex-col justify-between relative">

        {/* PHOTO + TEXT */}
        <div className="flex gap-10 items-start">
          <img
            src={testimonials[active].photo}
            className="w-72 h-96 rounded-2xl object-cover"
          />

          <p className="text-lg leading-relaxed max-w-lg">
            {testimonials[active].text}
          </p>
        </div>

        {/* AUTHOR */}
        <div>
          <p className="font-semibold mt-6">
            {testimonials[active].name}
          </p>
          <p className="text-sm opacity-80">
            {testimonials[active].role},{" "}
            {testimonials[active].company}
          </p>

          <div className="flex text-yellow-400 mt-2">★★★★★</div>
        </div>

        {/* PROGRESS + ARROW */}
        <div className="flex items-center gap-6 absolute bottom-10 right-10 left-16">
          <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
            <div
              key={active}
              className="h-full bg-white animate-[grow_6s_linear]"
            />
          </div>

          <button
            onClick={next}
            className="w-14 h-14 rounded-full bg-pink-600 flex items-center justify-center text-xl hover:scale-110 transition"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
