import React from "react";
import { motion } from "framer-motion";
import { books } from "../Data";

const BooksSection = () => {
  const loopBooks = [...books, ...books]; // duplicate for seamless scroll

  return (
    <section
      id="books"
      className="w-full bg-[#0d1525] py-20 px-6 md:px-20 text-white"
    >
      <h2 className="text-center text-4xl md:text-5xl font-bold tracking-wide mb-10">
        Pages I've Turned And Words That Shaped Me
      </h2>

      <div className="relative w-full overflow-hidden">
        <motion.div
          className="flex"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 18,
            ease: "linear", // perfectly linear scroll
            repeat: Infinity,
          }}
        >
          {loopBooks.map((book, index) => (
            <div
              key={index}
              className="flex-shrink-0 w-[260px] md:w-[320px]"
            >
              <div className="w-full h-[380px] md:h-[450px] overflow-hidden shadow-lg">
                <img
                  src={book.img}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-center mt-4 text-lg font-medium">{book.title}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <style>{`
        ::-webkit-scrollbar { display: none; }
      `}</style>
    </section>
  );
};

export default BooksSection;
