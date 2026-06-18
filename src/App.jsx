import React, { useState, useEffect } from "react";
import { Github, Linkedin, Globe, Download, Sun, Moon } from "lucide-react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const profile = {
    name: "Vishwas P G",
    role: "Computer Science Engineering Student",
    college: "St. Joseph Engineering College",
    email: "pgvishwas21@gmail.com",
    location: "India",
  };


  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode ? "bg-black text-gray-400" : "bg-white text-gray-800"} min-h-screen font-sans transition-colors duration-500 relative`}>

      <div className="bubble-bg">
      <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-700"}`}></div>
      <div className={`bubble ${darkMode ? "bg-purple-500" : "bg-gray-700"}`}></div>
      <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-300"}`}></div>
      <div className={`bubble ${darkMode ? "bg-purple-700" : "bg-gray-700"}`}></div>
      <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-900"}`}></div>
    </div>

      <header className={`${darkMode ? "bg-black/80 border-gray-800" : "bg-white/80 border-gray-300"} fixed top-0 left-0 right-0 z-50 backdrop-blur border-b transition-colors duration-500`}>
        <div className="max-w-8xl mx-auto flex items-center justify-between px-6 py-4">


          <div>

            <p className={`${darkMode ? "text-purple-400" : "text-purple-600"} text-xs font-bold uppercase tracking-wider`}>
              Local Time
            </p>

            <p className={`${darkMode ? "text-white" : "text-gray-900"} text-sm font-medium`}>
              {time.toLocaleTimeString("en-US", {
                hour12: true,
                hour: "numeric",
                minute: "2-digit",
                second: "2-digit",
              })}
              <span className={`${darkMode ? "text-gray-500" : "text-gray-500"} ml-2`}>IST</span>
            </p>

          </div>



          <div className="flex gap-4 items-center">

            <SocialIcon icon={<Github size={18} />} link="https://github.com/VishwasPG12" darkMode={darkMode} />
            <SocialIcon icon={<Linkedin size={18} />} link="https://linkedin.com/in/vishwas-p-g-36749925a" darkMode={darkMode} />
            <SocialIcon icon={<Globe size={18} />} link="#" darkMode={darkMode} />
            <SocialIcon icon={<Download size={18} />} link="/vishwas_resume.pdf" darkMode={darkMode} />


            <button onClick={toggleTheme} className={`p-3 border rounded-full transition-all duration-300 ${darkMode ? "border-gray-800 text-gray-500 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10" : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"}`}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

          </div>



        </div>
      </header>


      <main className="relative z-10 pt-32 px-6 transition-colors duration-500">


        <div className="max-w-7xl mx-auto space-y-14">


          <section className="flex flex-col items-center text-center space-y-6">


            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/40 to-purple-700/40 rounded-full blur opacity-2000"></div>
              <div className="relative w-50 h-50 rounded-full overflow-hidden border border-gray-40">
                <img
                  src="/profile2.png"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>


            <div className="space-y-3">
              <span className={`${darkMode ? "text-gray-600" : "text-gray-500"} text-xs uppercase tracking-widest`}>
                Welcome
              </span>

              <h1 className={`${darkMode ? "text-white" : "text-gray-900"} text-3xl md:text-4xl font-medium tracking-tight`}>
                Hi, I'm{" "}
                <span className="bg-gradient-to-r from-purple-400 to-purple-500 bg-clip-text text-transparent">
                  {profile.name}
                </span>
                , a{" "}
                <span className={`${darkMode ? "text-gray-500" : "text-gray-600"}`}>
                  {profile.role}
                </span>
              </h1>

              <p className={`${darkMode ? "text-gray-500" : "text-gray-700"} text-sm max-w-xl mx-auto`}>
                Focused on problem-solving, intuitive UI/UX design, visual editing, and building clean, efficient solutions.
              </p>
            </div>

          </section>


          <section className="space-y-10">


            <div className="space-y-4 text-center mx-auto">
              <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
                About Me
              </h2>

              <p
                className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-sm leading-relaxed`}
              >
                I'm a Computer Science student at{" "}
                <span className={`${darkMode ? "text-gray-200" : "text-gray-800"}`}>
                  {profile.college}
                </span>
                , passionate about building efficient and user-friendly web applications. I thrive on exploring modern technologies, tackling complex challenges, and delivering solutions that are both practical and elegant.
              </p>
            </div>


            <div className="space-y-6 text-center">
              <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
                My Tech Stack
              </h2>

              <div
                className={`${darkMode ? "text-gray-400" : "text-gray-700"} space-y-4 text-sm`}
              >

                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>
                    Programming
                  </p>
                  <p>Python, Java, SQL, C</p>
                </div>


                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>
                    Web Technologies
                  </p>
                  <p>HTML, CSS, JavaScript, React.js, Flask</p>
                </div>


                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>
                    Databases
                  </p>
                  <p>SQLite, MySQL</p>
                </div>


                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>
                    Tools
                  </p>
                  <p>VS Code, Git/GitHub, Android Studio, Figma, Canva</p>
                </div>
              </div>
            </div>

          </section>


          <section className="space-y-10">


            <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider text-center">
              Projects
            </h2>


            <div className="max-w-6xl mx-auto px-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                {[
                  {
                    "title": "Veesho – AI E-Commerce Platform",
                    "tags": ["React", "Node.js", "MongoDB", "Groq AI", "Axios"],
                    "description": "A full-stack marketplace featuring dynamic admin metrics and Groq AI (Llama 3.3) automated product copywriting. Implemented role-based dual-layer session guarding and a live PDF tax invoice engine with dynamic CGST/SGST splitting and tracking QR codes.",
                    "codeLink": "https://github.com/VishwasPG12/e-commerce"
                  },
                  {
                    "title": "Lumen – Knowledge Vault",
                    "tags": ["React", "Node.js", "Groq AI", "MongoDB", "Tailwind CSS"],
                    "description": "An AI-driven 'second brain' that automates web link archiving and information distillation using the Llama 3.3 70B model. Features JWT security, Groq integration, and a responsive masonry grid UI.",
                    "codeLink": "https://github.com/VishwasPG12/Lumen"
                  },
                  {
                    "title": "Resume Ranker",
                    "tags": ["Python", "Streamlit", "scikit-learn"],
                    "description": "An AI-powered screening tool built with Python, Streamlit, and scikit-learn. It uses TF-IDF vectorization to rank resumes against job descriptions.",
                    "codeLink": "https://github.com/VishwasPG12/Resume_Ranker"
                  },
                  {
                    "title": "SecureQRFileShare",
                    "tags": ["Python", "Streamlit", "PyCryptodome", "QR Code"],
                    "description": "A cybersecurity tool built with Python, Streamlit, and PyCryptodome. It implements AES-256 encryption and a unique offline QR-based key exchange for high-security file transfers.",
                    "codeLink": "https://github.com/VishwasPG12/SecureQRFileShare"
                  },
                  {
                    "title": "EduRural",
                    "tags": ["Android Studio", "Supabase", "SQLite"],
                    "description": "A low-latency Android learning app developed using Java and Android Studio, integrated with Supabase and SQLite. The app enables rural students to access study materials and an NCERT-trained chatbot, even in low-internet conditions.",
                    "codeLink": "https://github.com/VishwasPG12/EduRural"
                  }
                ].map((project, index, arr) => {
                  const isLastOddItem = arr.length % 2 !== 0 && index === arr.length - 1;

                  return (
                    <div
                      key={project.title}
                      className={`
            flex w-full 
            ${isLastOddItem ? "md:col-span-2 justify-center" : "justify-center"}
          `}
                    >
                      <div className="w-full max-w-xl">
                        <ProjectCard darkMode={darkMode} {...project} />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>


          <section className="space-y-3 pb-0 text-center">

            <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
              Contact
            </h2>


            <div>
              <a
                href={`mailto:${profile.email}?subject=Portfolio%20Inquiry&body=Hi%20Vishwas,%0A%0AI%20came%20across%20your%20portfolio...`}
                className={`${darkMode
                  ? "text-gray-300 hover:text-purple-400"
                  : "text-gray-700 hover:text-purple-600"} text-sm transition`}
              >
                {profile.email}
              </a>
            </div>


            <div>
              <a
                href="tel:+919633091802"
                className={`${darkMode
                  ? "text-gray-300 hover:text-purple-400"
                  : "text-gray-700 hover:text-purple-600"} text-sm transition`}
              >
                +91 96330 91802
              </a>
            </div>


            <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} text-sm`}>
              {profile.location}
            </p>


          </section>



        </div>

        <footer className="mt-10 pb-13 text-center transition-colors duration-500">
          <p
            className={`text-xs ${darkMode ? "text-gray-500" : "text-gray-600"
              }`}
          >
            &copy; {new Date().getFullYear()}. Vishwas P G. All rights reserved.
          </p>
        </footer>


      </main>
    </div>
  );
}

function ProjectCard({ title, description, codeLink, darkMode }) {
  return (
    <div
      className={`rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300 h-full
      ${darkMode
          ? "bg-black/40 border-gray-800 hover:border-purple-500/40"
          : "bg-white border-gray-300 hover:border-purple-600/40"
        }`}
    >
      <div>
        <h3
          className={`text-lg font-medium mb-2
          ${darkMode ? "text-white" : "text-gray-900"}`}
        >
          {title}
        </h3>

        <p
          className={`text-sm mb-6
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          {description}
        </p>
      </div>

      <a
        href={codeLink}
        target="_blank"
        rel="noreferrer"
        className={`w-fit inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition
        ${darkMode
            ? "bg-gray-900 text-white hover:bg-gray-800"
            : "bg-gray-200 text-gray-900 hover:bg-gray-300"
          }`}
      >
        <Github size={14} /> Code
      </a>
    </div>
  );
}



function SocialIcon({ icon, link, darkMode }) {
  return (
    <a
      href={link}
      target="_blank"
      rel="noreferrer"
      className={`p-3 border rounded-full transition-all duration-300 ${darkMode
        ? "border-gray-800 text-gray-500 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10"
        : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"
        }`}
    >
      {icon}
    </a>
  );
}
