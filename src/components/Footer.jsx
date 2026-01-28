import React from "react";
import { Link } from "react-router-dom";
import {
  FaLinkedinIn,
  FaInstagram,
  FaWhatsapp,
  FaEnvelope,
  FaMapMarkerAlt,
  FaInfoCircle,
  FaBriefcase,
  FaBlog,
  FaSitemap,
  FaTools,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// import linkedinLogo from "../assets/linkedin-svgrepo-com.svg";
// import instagramLogo from "../assets/instagram-svgrepo-com.svg";
// import xLogo from "../assets/twitter-svgrepo-com.svg";

const socialLinks = [
  {
    name: "Linked In",
    handle: "@softwaregiant",
    icon: <FaLinkedinIn />,
    // img: linkedinLogo,
  },
  {
    name: "Instagram",
    handle: "@software.giant",
    icon: <FaInstagram />,
    // img: instagramLogo,
  },
  {
    name: "X",
    handle: "@_Software_Giant",
    icon: <FaXTwitter />,
    // img: xLogo,
  },
];

const Footer = () => {
  return (
    <footer className="w-full bg-white text-[#2a0d45] px-6 md:px-20 pt-20 pb-10">
      {/* TOP */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* LEFT */}
        <div>
          <h2 className="text-5xl md:text-6xl font-semibold leading-tight mb-10 md:mb-12">
            Follow Us For the <br /> Latest Updates
          </h2>

          {/* SOCIAL LINKS */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-16 mb-14">
            {socialLinks.map((item, index) => (
              <div
                key={index}
                className="group flex items-center gap-4 hover:-translate-y-1 transition"
              >
                <span className="text-5xl text-purple-700 group-hover:scale-110 transition">
                  {item.icon}
                </span>

                <div>
                  <p className="text-2xl font-semibold">{item.name}</p>
                  <p className="text-xl text-gray-600">{item.handle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-6 text-2xl">
            <div className="flex items-center gap-6">
              <FaWhatsapp className="text-purple-700 text-3xl" />
              +91 93153-12511
            </div>

            <div className="flex items-center gap-6">
              <FaEnvelope className="text-purple-700 text-3xl" />
              support@softwaregiant.in
            </div>

            <div className="flex items-center gap-6">
              <FaMapMarkerAlt className="text-purple-700 text-3xl" />
              2nd floor, D-123, Sector-50, Noida, 201301
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex flex-col justify-center lg:items-end">
          <p className="text-2xl text-gray-500 mb-4">
            Subscribe to our Newsletter
          </p>

          <input
            type="email"
            placeholder="Enter your Email Address"
            className="w-full lg:w-[26rem] border-b border-gray-400 bg-transparent focus:outline-none py-4 mb-6 text-xl"
          />

          <button className="px-14 py-5 rounded-full bg-pink-600 text-white text-xl font-semibold transition-all duration-300 hover:bg-pink-700 hover:scale-105">
            Submit
          </button>
        </div>
      </div>

      {/* DIVIDER */}
      <div className="max-w-7xl mx-auto my-12 border-t border-gray-200" />

      {/* BOTTOM NAV */}
      <div className="max-w-7xl mx-auto flex flex-wrap gap-14 text-[1.65rem] font-medium">
        <FooterLink to="/about" icon={<FaInfoCircle />} label="About Us" />
        <FooterLink to="/services" icon={<FaTools />} label="Services" />
        <FooterLink to="/work" icon={<FaBriefcase />} label="Work" />
        <FooterLink to="/blogs" icon={<FaBlog />} label="Blogs" />
        <FooterLink
          to="/careers"
          icon={<FaBriefcase />}
          label="Careers"
          highlight
        />
        <FooterLink to="/sitemap" icon={<FaSitemap />} label="Sitemap" />
      </div>

      {/* COPYRIGHT */}
      <div className="max-w-7xl mx-auto mt-6 text-lg text-gray-600">
        © 2025 Software Giant. All Rights Reserved.
      </div>
    </footer>
  );
};

const FooterLink = ({ to, icon, label, highlight }) => (
  <Link
    to={to}
    className={`flex items-center gap-4 transition hover:text-purple-700 ${
      highlight ? "text-purple-700" : ""
    }`}
  >
    <span className="text-[1.7rem]">{icon}</span>
    {label}
  </Link>
);

export default Footer;
