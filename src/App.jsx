import React from 'react';
import './App.css';
import Navbar from './Component/Navbar';
import EmailSidebar from './Component/Emailslidebar';
import SocialSidebarBottom from './Component/Letstalk';
import About from './Component/About';
import Contact from './Component/Contact';
import Projects from './Component/Projects';
import BooksSection from './Component/BooksSection';
import Experience from './Component/Experience';
import Home from './Component/Home';




function App() {
  return (
    <div className="w-full overflow-hidden">
      <Navbar />
      <Home />
      <About />
      <Experience />
         <BooksSection />
         <Projects />  
         <Contact />
      <SocialSidebarBottom />
      <EmailSidebar />

    </div>
  );
}

export default App;