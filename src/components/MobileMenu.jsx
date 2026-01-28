import React, { useEffect } from "react";
import { gsap } from "gsap";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaInstagram,
  FaLinkedinIn
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { BsWhatsapp } from "react-icons/bs";

const menuItems = [
  "Home",
  "About Us",
  "Works",
  "Services",
  "Careers",
  "Blogs",
  "Contact Us",
];

const MobileMenu = ({ open, onClose }) => {

  useEffect(() => {
    if (open) {
      gsap.to(".menu-panel", {
        x: 0,
        duration: 0.8,
        ease: "power4.out",
      });

      gsap.fromTo(
        ".menu-item",
        { x: 40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.08,
          delay: 0.3,
          ease: "power3.out",
        }
      );
    } else {
      gsap.to(".menu-panel", {
        x: "100%",
        duration: 0.6,
        ease: "power4.in",
      });
    }
  }, [open]);

  return (
    <div
      className={`fixed inset-0 z-40 ${
        open ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      {/* ✅ BACKDROP (FIXED) */}
      {open && (
        <div
          onClick={onClose}
          className="absolute inset-0 bg-black/40"
        />
      )}

      {/* PANEL */}
      <div className="menu-panel absolute top-0 right-0 w-[85%] max-w-sm h-full bg-gradient-to-b from-[#12001f] to-[#3b004f] px-8 py-8 translate-x-full flex flex-col">

        {/* MENU ITEMS */}
        <ul className="space-y-6 flex-1">
          {menuItems.map((item, i) => (
            <li
              key={i}
              className={`menu-item text-3xl font-semibold ${
                item === "Services" ? "text-purple-500" : "text-white"
              }`}
            >
              {item}
            </li>
          ))}
        </ul>

        {/* CONTACT + SOCIAL */}
        <div className="mt-10 text-white space-y-5">

          <a href="mailto:support@softwaregiant.in" className="flex items-center gap-3 group">
            <FaEnvelope className="text-xl group-hover:scale-110 group-hover:text-pink-400 transition" />
            <span className="group-hover:text-pink-400 transition">
              support@softwaregiant.in
            </span>
          </a>

          <a href="tel:+919315312511" className="flex items-center gap-3 group">
            <FaPhoneAlt className="text-xl group-hover:scale-110 group-hover:text-pink-400 transition" />
            <span className="group-hover:text-pink-400 transition">
              +91 93153 12511
            </span>
          </a>

          <div className="flex gap-6 pt-4 text-2xl">
            <a
              href="https://wa.me/919315312511"
              target="_blank"
              className="hover:scale-125 hover:text-green-400 transition"
            >
              <BsWhatsapp />
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              className="hover:scale-125 hover:text-pink-400 transition"
            >
              <FaInstagram />
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              className="hover:scale-125 hover:text-blue-400 transition"
            >
              <FaLinkedinIn />
            </a>

            <a
              href="https://twitter.com/"
              target="_blank"
              className="hover:scale-125 hover:text-white transition"
            >
              <FaXTwitter />
            </a>
          </div>

        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
