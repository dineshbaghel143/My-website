import React, { useState } from "react";

const faqs = [
  {
    question: "What kind of businesses do you work with?",
    answer:
      "We work with startups, SMEs, enterprises, and funded companies across multiple industries including SaaS, eCommerce, fintech, and healthcare.",
  },
  {
    question: "Do you offer end-to-end development?",
    answer:
      "Yes. We provide complete end-to-end services including discovery, UI/UX design, development, testing, deployment, and post-launch support.",
  },
  {
    question: "How much does a project cost?",
    answer:
      "Project cost depends on scope, complexity, and timeline. We provide transparent pricing after understanding your requirements.",
  },
  {
    question: "Do you offer MVP development for startups?",
    answer:
      "Absolutely. We specialize in MVP development to help startups validate ideas quickly and cost-effectively.",
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggle = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="relative w-full min-h-screen bg-gradient-to-b from-[#12001f] to-[#2a0038] text-white px-6 md:px-20 py-28">
      
      {/* FADED HEADING */}
      <h2 className="absolute top-24 left-6 md:left-20 text-6xl md:text-7xl font-bold text-white/10 select-none">
        Frequently Asked Questions
      </h2>

      {/* CONTENT */}
      <div className="relative max-w-5xl mx-auto mt-32 space-y-8">
        {faqs.map((faq, index) => (
          <div key={index}>
            
            {/* QUESTION ROW */}
            <button
              onClick={() => toggle(index)}
              className="w-full flex justify-between items-center text-left py-6 text-2xl md:text-3xl font-semibold"
            >
              <span>{faq.question}</span>
              <span className="text-4xl font-light">
                {activeIndex === index ? "−" : "+"}
              </span>
            </button>

            {/* DIVIDER */}
            <div className="w-full h-px bg-white/40" />

            {/* ANSWER */}
            <div
              className={`overflow-hidden transition-all duration-500 ease-in-out ${
                activeIndex === index
                  ? "max-h-40 opacity-100 mt-4"
                  : "max-h-0 opacity-0"
              }`}
            >
              <p className="text-white/80 text-base md:text-lg leading-relaxed">
                {faq.answer}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FAQ;
