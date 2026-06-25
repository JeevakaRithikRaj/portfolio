import { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Credentials from './components/Credentials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor3D from './components/CustomCursor3D';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');

  // Interactive section Observer logic
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'resume', 'credentials', 'contact'];
    
    const observerOptions = {
      root: null,
      rootMargin: '-30% 0px -60% 0px', // Focus window centered on screen viewport
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);

    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => {
      sections.forEach((id) => {
        const element = document.getElementById(id);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  // Smooth scroll handler helper
  const handleSectionClick = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerOffset = 80; // Offset for sticky navigation bar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
      setActiveSection(sectionId);
    }
  };

  // Hire Me scroll landing handler
  const handleHireMeClick = () => {
    handleSectionClick('contact');
  };

  // High stability real text resume file-creation & download mechanism
  const handleDownloadResume = () => {
    const resumeText = `
JEEVAKA RITHIK RAJ R
Full-Stack Developer
Email: jeevakarithikraj321@gmail.com
Phone: +91 9677713669
Location: Salem, India
GitHub: https://github.com/JeevakaRithikRaj
LinkedIn: https://www.linkedin.com/in/jeevaka-rithik-raj-0a8268382

--------------------------------------------------
SUMMARY
--------------------------------------------------
I build elegant web experiences with modern JavaScript, scalable APIs, and thoughtful UI.
Highly experienced in Node.js, Express.js, React, and MongoDB/MySQL database architectures.

--------------------------------------------------
WORK EXPERIENCE
--------------------------------------------------
Senior Full Stack Developer | TechOps Solutions, Bangalore (2022 — Present)
- Lead developer building full-stack applications, managing system architecture, and mentoring junior engineers.
- Reduced database query latency by over 32% by restructuring indices and database schema designs.
- Mentored a cross-functional squad of 5 frontend developers, increasing release speed by 25%.

Full Stack Engineer | Fintech Spark, Bangalore (2020 — 2022)
- Built custom micro-finance platforms using Express.js and MySQL, serving over 10,000 active daily transactions.
- Developed pixel-perfect dynamic React components with unified state synchronization across multiple client devices.
- Configured CI/CD automated test pipelines that reduced production deployment disruptions to near-zero.

--------------------------------------------------
EDUCATION
--------------------------------------------------
Bachelor of Engineering in Computer Science (2024 — 2028)
Dhirajlal Gandhi College of Technology

12th Standard (2023 — 2024)
Jairam Public School, Salem 636008

10th Standard (2021 — 2022)
Sri Seshaas International Public School

--------------------------------------------------
TECHNICAL SKILLS
--------------------------------------------------
- Frontend: HTML5, CSS3, JavaScript, React, Tailwind CSS
- Backend: Node.js, Express.js, MongoDB, MySQL
- Tools: Git, GitHub, REST APIs, CI/CD pipelines
`;

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', 'Jeevaka_Rithik_Raj_R_Resume.txt');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="bg-black min-h-screen font-sans text-gray-300 selection:bg-[#e2b43b] selection:text-black">
      {/* Dynamic 3D interactive cursor tracker */}
      <CustomCursor3D />

      {/* Headersticky Navbar */}
      <Header activeSection={activeSection} onSectionClick={handleSectionClick} />

      {/* Main Sections */}
      <Hero onHireMeClick={handleHireMeClick} onDownloadResume={handleDownloadResume} />
      <About />
      <Skills />
      <Projects />
      <Resume onDownloadResume={handleDownloadResume} />
      <Credentials />
      <Contact />

      {/* Persistent Footer with scroll jump link */}
      <Footer onBackToTop={() => window.scrollTo({ top: 0, behavior: 'smooth' })} />
    </div>
  );
}
