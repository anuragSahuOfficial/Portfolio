import React from "react";
import { techicons } from "../Data";

const About = () => {
  return (
    <section
      id="about"
      className="w-full min-h-screen bg-[#0d1525] text-white flex justify-center items-center px-6 md:px-20 py-20"
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-20">

        {/* ---------------- LEFT TEXT SECTION ---------------- */}
        <div>
          <h2 className="text-4xl font-bold mb-20">
             <span className="text-indigo-400">01.</span> About Me</h2>
          <p className="text-gray-300 leading-7">
            My name is <span className="font-semibold text-white">Anurag Sahu</span>.
            I am an ambitious person who enjoys learning new things and exploring how
            technology works behind the scenes.
          </p>
          <br />
          <p className="text-gray-300 leading-7">
            I love understanding how systems work — often breaking and rebuilding things
            to uncover their inner workings. My goal is to create value for as many
            people as possible using technology.
          </p>
          <br />
          <p className="text-gray-300 leading-7">
            As I grew up, my curiosity in computers became stronger. Despite challenges
            like limited internet access, I continued learning — especially hacking,
            cybersecurity, programming, and backend development.
          </p>
          <br />
          <p className="text-gray-300 leading-7">
            I enjoy solving complex problems, automating processes, and building systems that
            are efficient, secure, and scalable. Beyond technical skills, I am passionate about
            innovation, teamwork, and continuous learning — always seeking ways to stay ahead in
            the fast-evolving tech landscape.
          </p>
          <br />
          <p className="text-gray-300 leading-7">
            Looking forward, I aspire to contribute to projects that make a real difference, blending
            creativity and technology to improve experiences and empower people. I believe that with curiosity,
            persistence, and the right mindset, there’s no limit to what can be achieved in the world of technology.
          </p>
        </div>

        {/* ---------------- RIGHT TECH ICONS ---------------- */}
        <div className="flex justify-center items-start mt-50">
          <div className="grid grid-cols-3 gap-8">
            {Object.entries(techicons).map(([name, url], index) => (
              <img
                key={index}
                src={url}
                alt={name}
                className={`w-20 h-20 ${name === "react" ? "animate-spin-slow" : ""}`}
              />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
