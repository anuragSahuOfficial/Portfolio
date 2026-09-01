import React, { useState } from "react";
import { experiences } from "../Data";

const WorkExperience = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section
      id="works"
      className="w-full bg-[#0d1525] text-white px-6 md:px-20 py-20"
    >
      {/* Header */}
      <div className="w-full flex items-center gap-4 mb-30">
        <h2 className="text-3xl font-bold text-[#c7d3e0] whitespace-nowrap">
          <span className="text-indigo-400">02.</span><span className="ml-1">Where I’ve Worked</span>
        </h2>
        <div className="h-[1px] bg-gray-500 opacity-40 flex-1"></div>
      </div>

      {/* Content */}
      <div className="w-full flex flex-col lg:flex-row gap-10 ">
        {/* Left tabs */}
        <div className="flex lg:flex-col gap-4">
          {experiences.map((exp, index) => (
            <button
              key={index}
              className={`px-4 py-2 border-l-2 lg:border-l-0 lg:border-t-2 text-left ${
                index === activeIndex
                  ? "border-[#00FFFF] text-white"
                  : "border-transparent text-gray-400"
              }`}
              onClick={() => setActiveIndex(index)}
            >
              {exp.company}
            </button>
          ))}
        </div>

        {/* Right details */}
        <div className="flex-1">
          <h3 className="text-xl font-bold mb-1">
            {experiences[activeIndex].role}
          </h3>

          <p className="text-gray-400 mb-4">
            {experiences[activeIndex].duration}
          </p>

          <ul className="space-y-3">
            {experiences[activeIndex].description.map((desc, idx) => (
              <li key={idx} className="text-gray-300">
                ▸ {desc}
                <br />
                <br />
                <br />
                <br />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WorkExperience;
