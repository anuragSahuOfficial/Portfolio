import React, { useEffect, useState } from "react";
import { Navobj } from "../Data.jsx";
import Aos from "aos";
import "aos/dist/aos.css";

const Navbar = () => {
  useEffect(() => {
    Aos.init({ duration: 800, easing: "ease-in-out" });
  }, []);

  const [isScroll, setScroll] = useState(false);
  const [isActive, setIsActive] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScroll(window.scrollY > 10);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={` bg-#0d1525 fixed top-0 left-0 w-full z-50 py-4 transition duration-500 ${
        isScroll ? "bg-black shadow-lg" : "bg-transparent"
      }`}
    >
      <nav
        data-aos="fade-down"
        className="w-11/12 mx-auto flex justify-between items-center"
      >
        {/* Logo */}
        <div>
          <a href="/">
            <p
              className={`text-2xl font-semibold transition-all duration-300 ${
                isScroll ? "text-white" : "text-white"
              }`}
            >
              {Navobj.sidehead}
            </p>
          </a>
        </div>

        {/* Nav Items */}
        <ul className="flex items-center gap-8">
          {Navobj.navitems.map((item, idx) => (
            <li key={idx}>
              <a
                href={item.link}
                onClick={() => setIsActive(idx)}
                className={`transition-colors duration-300 font-medium ${
                  isScroll
                    ? "text-white hover:text-blue-500"
                    : "text-black hover:text-blue-400"
                } ${isActive === idx ? "text-blue-500" : ""}`}
              >
                {String(idx + 1).padStart(2, "0")}. {item.name}
              </a>
            </li>
          ))}

          {/* Resume Button */}
          <a
            href={Navobj.navbutton.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`ml-6 px-6 py-2 border font-medium rounded transition-all duration-300 transform hover:scale-105 ${
              isScroll
                ? "border-white text-white hover:bg-white hover:text-black"
                : "border-black text-black hover:bg-black hover:text-white"
            }`}
          >
            Resume
          </a>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
