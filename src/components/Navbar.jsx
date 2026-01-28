import React, { useEffect, useState } from "react";

const Navbar = ({ open, onOpen, onClose }) => {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  // 🔹 Hide / Show on scroll
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 80) {
        setVisible(false); // scroll down → hide
      } else {
        setVisible(true); // scroll up → show
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [lastScrollY]);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 bg-transparent px-6 py-4 flex justify-between items-center
      transition-transform duration-300 ${visible ? "translate-y-0" : "-translate-y-full"}`}
    >
      <div className="text-xl font-bold text-purple-700">
        {/* Software Giant */}
      </div>

      {/* 🔹 SINGLE BUTTON: Hamburger ⇄ Close */}
      <button
        onClick={open ? onClose : onOpen}
        className="text-3xl text-purple-700 focus:outline-none"
        aria-label="Menu"
      >
        {open ? "✕" : "☰"}
      </button>
    </nav>
  );
};

export default Navbar;
