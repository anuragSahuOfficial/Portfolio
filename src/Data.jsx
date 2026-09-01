// ------------------- NAV OBJECT ---------------------
import resume from "./Assets/Anurag Resume.pdf"
export const Navobj = {
  sidehead: "Portfolio.",
  navitems: [
    { name: "About", link: "#about" },
    { name: "Works", link: "#works" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ],
  navbutton: {
    name: "Resume",
    link: resume,
  },
};

// Export all icons inside one object
export const mediaicons = {
  github: (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 1024 1024"
      className="h-[1.8rem] w-[1.8rem] text-xl cursor-pointer"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M511.6 76.3C264.3 76.2 64 276.4 64 523.5 64 718.9 189.3 885 363.8 946c23.5 5.9 19.9-10.8 19.9-22.2v-77.5c-135.7 15.9-141.2-73.9-150.3-88.9C215 726 171.5 718 184.5 703c30.9-15.9 62.4 4 98.9 57.9 26.4 39.1 77.9 32.5 104 26 5.7-23.5 17.9-44.5 34.7-60.8-140.6-25.2-199.2-111-199.2-213 0-49.5 16.3-95 48.3-131.7-20.4-60.5 1.9-112.3 4.9-120 58.1-5.2 118.5 41.6 123.2 45.3 33-8.9 70.7-13.6 112.9-13.6 42.4 0 80.2 4.9 113.5 13.9 11.3-8.6 67.3-48.8 121.3-43.9 2.9 7.7 24.7 58.3 5.5 118 32.4 36.8 48.9 82.7 48.9 132.3 0 102.2-59 188.1-200 212.9a127.5 127.5 0 0 1 38.1 91v112.5c.8 9 0 17.9 15 17.9 177.1-59.7 304.6-227 304.6-424.1 0-247.2-200.4-447.3-447.5-447.3z"></path>
    </svg>
  ),
  instaicon: (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 1024 1024"
      className="h-[1.8rem] w-[1.8rem] text-xl cursor-pointer"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M512 378.7c-73.4 0-133.3 59.9-133.3 133.3S438.6 645.3 512 645.3 645.3 585.4 645.3 512 585.4 378.7 512 378.7zM911.8 512c0-55.2.5-109.9-2.6-165-3.1-64-17.7-120.8-64.5-167.6-46.9-46.9-103.6-61.4-167.6-64.5-55.2-3.1-109.9-2.6-165-2.6-55.2 0-109.9-.5-165 2.6-64 3.1-120.8 17.7-167.6 64.5C132.6 226.3 118.1 283 115 347c-3.1 55.2-2.6 109.9-2.6 165s-.5 109.9 2.6 165c3.1 64 17.7 120.8 64.5 167.6 46.9 46.9 103.6 61.4 167.6 64.5 55.2 3.1 109.9 2.6 165 2.6 55.2 0 109.9.5 165-2.6 64-3.1 120.8-17.7 167.6-64.5 46.9-46.9 61.4-103.6 64.5-167.6 3.2-55.1 2.6-109.8 2.6-165zM512 717.1c-113.5 0-205.1-91.6-205.1-205.1S398.5 306.9 512 306.9 717.1 398.5 717.1 512 625.5 717.1 512 717.1zm213.5-370.7c-26.5 0-47.9-21.4-47.9-47.9s21.4-47.9 47.9-47.9 47.9 21.4 47.9 47.9a47.84 47.84 0 0 1-47.9 47.9z"></path>
    </svg>
  ),
  linkdinicon: (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 448 512"
      className="h-[1.8rem] w-[1.8rem] text-xl cursor-pointer"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z"></path>
    </svg>
  ),
  facebookicon: (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 512 512"
      className="h-[1.8rem] w-[1.8rem] text-xl cursor-pointer"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z"></path>
    </svg>
  ),
leetcode: (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className="h-[1.8rem] w-[1.8rem] text-xl cursor-pointer"
  >
    <path d="M16.195 3.433 8.762 10.86a2.18 2.18 0 0 0 0 3.087l7.433 7.428a1.2 1.2 0 1 0 1.697-1.697l-7.1-7.104 7.1-7.1a1.2 1.2 0 1 0-1.697-1.698z" />
    <path d="M12.54 7.006a1.2 1.2 0 1 0-1.698-1.697L4.3 11.85a3.58 3.58 0 0 0 0 5.058l6.543 6.543a1.2 1.2 0 1 0 1.698-1.698L6 15.21a1.18 1.18 0 0 1 0-1.67l6.54-6.534z" />
  </svg>
),

  whatsapp: (
    <svg
      stroke="currentColor"
      fill="currentColor"
      strokeWidth="0"
      viewBox="0 0 512 512"
      className="text-black text-3xl cursor-pointer"
      height="1em"
      width="1em"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M260.062 32C138.605 32 40.134 129.701 40.134 250.232c0 41.23 11.532 79.79 31.559 112.687L32 480l121.764-38.682c31.508 17.285 67.745 27.146 106.298 27.146C381.535 468.464 480 370.749 480 250.232 480 129.701 381.535 32 260.062 32zm109.362 301.11c-5.174 12.827-28.574 24.533-38.899 25.072-10.314.547-10.608 7.994-66.84-16.434-56.225-24.434-90.052-83.844-92.719-87.67-2.669-3.812-21.78-31.047-20.749-58.455 1.038-27.413 16.047-40.346 21.404-45.725 5.351-5.387 11.486-6.352 15.232-6.413 4.428-.072 7.296-.132 10.573-.011 3.274.124 8.192-.685 12.45 10.639 4.256 11.323 14.443 39.153 15.746 41.989 1.302 2.839 2.108 6.126.102 9.771-2.012 3.653-3.042 5.935-5.961 9.083-2.935 3.148-6.174 7.042-8.792 9.449-2.92 2.665-5.97 5.572-2.9 11.269 3.068 5.693 13.653 24.356 29.779 39.736 20.725 19.771 38.598 26.329 44.098 29.317 5.515 3.004 8.806 2.67 12.226-.929 3.404-3.599 14.639-15.746 18.596-21.169 3.955-5.438 7.661-4.373 12.742-2.329 5.078 2.052 32.157 16.556 37.673 19.551 5.51 2.989 9.193 4.529 10.51 6.9 1.317 2.38.901 13.531-4.271 26.359z"></path>
    </svg>
  ),
};

export const techicons = {
  html: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg",
  css: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg",
  js: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg",
  react: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
  mysql: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg",
  springboot: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original-wordmark.svg",
  springsecurity: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg",
  tailwind: "https://cdn.jsdelivr.net/npm/simple-icons@v9/icons/tailwindcss.svg",
  kubernetes: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kubernetes/kubernetes-plain.svg",
};




// ------------------- PROJECTS OBJECT ---------------------

import shopSphereImg from "./Assets/project1.png";

import estate from "./Assets/project1.png";
import socialVImg from "./Assets/project2.png";

export const projectsData = [
  {
    id: 1,
    featured: true,
    title: "Shop Sphere",
    description:
      "Built RestFul APIs with Spring Boot to handle products, users, carts, and orders, enabling smooth communication between frontend and backend.",
    tech: ["React Js", "FetchApi", "Tailwind", "MySql", "SpringBoot"],
    image: shopSphereImg, // your project image
    position: "left", // image left, text right
  },
  {
    id: 2,
    featured: true,
    title: "REAL E-STATE",
    description:
      "Designed and executed residential and commercial projects emphasizing modern architecture, functionality, and sustainability.",
    tech: ["Tailwind", "React Js", "Javascript"],
    image: socialVImg,
    position: "right", // image right, text left
  },
  {
    id: 3,
    featured: true,
    title: "Social V",
    description:
      "A social media frontend website built using React with dynamic rendering. Uses React Router for smooth navigation and state management.",
    tech: ["React Js", "Tailwind", "HTML", "Javascript"],
    image: estate,
    position: "left",
  },
];

// ------------------- BOOKS OBJECT ---------------------
import MBA from "./Assets/mba.png";
import Book from "./Assets/book.png";
import Zero from "./Assets/zero.png";
import Law from "./Assets/law.png";
import Mythe from "./Assets/mythe.png";
import Rich from "./Assets/rich.png";

export const books = [
  {
    title: "The Personal MBA",
    img: MBA,
  },
  {
    title: "Zero to One",
    img: Zero,
  },
  {
    title: "48 Laws of Power",
    img: Law,
  },
  {
    title: "Rich Dad Poor Dad",
    img: Rich,
  },
  {
    title: "The E-Myth Revisited",
    img: Mythe,
  },
  {
    title: "Who Moved My Cheese?",
    img: Book,
  },
];



// ExperienceData.jsx
export const experiences = [
  {
    company: "Kodnest",
    role: "Software Development Intern",
    duration: "July 01 2025 - Mar 01 2026",
    description: [
      "I completed an internship at KodNest, where I gained hands-on experience in Java, MySQL, and Frontend Technologies (HTML, CSS, JavaScript). During this internship, I worked on real-world projects that helped me strengthen my problem-solving and coding skills. I collaborated with team members to design, develop, and debug applications, which improved my understanding of software development practices.",
      "I also learned how to write efficient database queries, build responsive user interfaces, and follow industry - standard coding practices.Through guidance from experienced professionals, I enhanced my technical knowledge, communication skills, and ability to work in a team - oriented environment.This experience has prepared me to contribute effectively in a professional software development role.",
    ],
  },
];

