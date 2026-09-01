import React from "react";

const Contact = () => {
  return (
    <section
      id="contact"
      className="w-full min-h-screen bg-[#0d1525] text-white flex flex-col justify-center items-center px-6 md:px-20"
    >
      {/* Content Wrapper */}
      <div className="flex flex-col justify-center items-center mt-30">

        {/* Top small heading */}
        <p className="text-gray-400 text-7xl mb-10">
           <span className="text-indigo-400">04.</span> What’s Next?</p>

        {/* Main Heading */}
        <h2 className="text-4xl md:text-5xl font-bold mb-10 text-center text-gray-200">
          Get In Touch
        </h2>

        {/* Description */}
        <p className="text-gray-400 text-center text-2xl max-w-3xl mb-12 leading-relaxed">
          Although I’m not currently looking for any new opportunities, my inbox is always open.
          Whether you have a question or just want to say hi, I’ll try my best to get back to you!
        </p>

        {/* Button */}
        <a
          href="mailto:your-email@example.com"
          className="px-10 py-4 border border-white text-white rounded-md hover:bg-white hover:text-[#0d1525] transition-all duration-300"
        >
          Say Hello!
        </a>
      </div>

      {/* Footer */}
      <div className="w-full flex justify-center mt-auto mb-6">
        <p className="text-gray-400 text-lg md:text-2xl text-center">
          Designed & Built by Anurag Sahu in React
        </p>
      </div>
    </section>
  );
};

export default Contact;
