import "aos/dist/aos.css";

const Home = () => {
  return (
    <section className="w-full min-h-screen flex">

      {/* Left Side - Main Content */}
      <div className="flex-2 bg-[#0d1525] flex flex-col justify-center px-6 md:px-20 py-20">
        <p className="text-gray-300 text-3xl font-semibold mb-4 mt-5">
          Hi, my name is
        </p>

        <h1 className="text-5xl md:text-7xl font-bold text-gray-200">
          Anurag Sahu.
        </h1>

        <h2 className="text-4xl md:text-6xl font-bold text-gray-400 mt-4 leading-tight">
          Turning ideas into impact <br /> through Web Dev.
        </h2>

        <p className="text-gray-300 text-lg mt-15">
          I'm a full-stack web developer with a passion for creating dynamic and
          interactive web applications. I have experience in both front-end and
          back-end technologies and I'm always eager to learn and implement new
          skills.
        </p>

        <a
          href="http://www.linkedin.com/in/anurag-4176s"
          target="_blank"
          className="inline-block mt-20 border border-gray-300 text-gray-100 px-8 py-4 rounded-lg text-xl font-semibold hover:bg-gray-200 hover:text-black transition duration-300"
          style={{ maxWidth: "250px" }}
        >
          Check out my Linkedin!
        </a>
      </div>

      {/* Right Side - Welcome Section */}
      <div className="w-1/3 bg-white flex items-center justify-center">
        <div>
          <h1 className="pr-10 text-5xl md:text-7xl font-bold text-gray-900 mb-5">
            Welcome
          </h1>
          <h2 className="pl-20 text-center text-xl font-bold md:text-2xl text-gray-700 mb-4">
            To My
          </h2>
          <h1
            className="pl-15 text-5xl md:text-7xl font-bold text-blue-500 hover:text-gray-900 transition-colors duration-300 cursor-pointer"
          >
            Portfolio
          </h1>
        </div>
      </div>
    </section>
  );
};

export default Home;
