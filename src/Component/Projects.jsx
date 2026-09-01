import React from "react";
import { projectsData } from "../Data";

const Projects = () => {
  return (
    <section
      id="projects"
      className="w-full bg-[#0d1525] text-white py-20 px-6 md:px-20"
    >
      <h2 className="text-3xl md:text-4xl font-semibold mb-12">
        <span className="text-[#9AB1FF]">03.</span> Some Things I’ve Built
      </h2>

      <div className="flex flex-col gap-32">
        {projectsData.map((item) => (
          <div
            key={item.id}
            className={`w-full flex flex-col lg:flex-row items-center gap-10 ${
              item.position === "right" ? "lg:flex-row-reverse" : ""
            }`}
          >
            {/* IMAGE */}
            <div className="relative w-full lg:w-[55%]">
              <img
                src={item.image}
                alt={item.title}
                className="w-full rounded-xl opacity-70 hover:opacity-100 duration-300"
              />
            </div>

            {/* CONTENT */}
            <div className="w-full lg:w-[45%] relative">
              <p className="text-[#9AB1FF] text-sm mb-2">Featured Project</p>

              <h3 className="text-2xl md:text-3xl font-semibold mb-3">
                {item.title}
              </h3>

              <div className="bg-[#132036] p-6 rounded-xl shadow-lg mb-4">
                <p className="text-sm leading-relaxed text-gray-300">
                  {item.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-4 text-sm text-gray-300">
                {item.tech.map((t, i) => (
                  <span key={i}>{t}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
