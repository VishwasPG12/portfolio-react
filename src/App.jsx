import React, { useState, useEffect } from "react";
import { Github, Linkedin, Globe, Download, Sun, Moon, Menu, X, Briefcase, Mail, Phone, MapPin, GraduationCap, Instagram, ExternalLink } from "lucide-react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className={`${darkMode ? "bg-black text-gray-300" : "bg-white text-gray-800"} min-h-screen font-sans transition-colors duration-500 relative`}>
      
      <div className="bubble-bg">
        <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-700"}`}></div>
        <div className={`bubble ${darkMode ? "bg-purple-500" : "bg-gray-700"}`}></div>
        <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-300"}`}></div>
        <div className={`bubble ${darkMode ? "bg-purple-700" : "bg-gray-700"}`}></div>
        <div className={`bubble ${darkMode ? "bg-white" : "bg-purple-900"}`}></div>
      </div>

      <header className={`${darkMode ? "bg-black/80 border-gray-800" : "bg-white/80 border-gray-300"} fixed top-0 left-0 right-0 z-50 backdrop-blur border-b transition-colors duration-500`}>
        <div className="max-w-8xl mx-auto grid grid-cols-2 md:grid-cols-3 items-center px-6 py-4">
          
          <div className="justify-self-start">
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
              <span className="text-gray-500 ml-2">IST</span>
            </p>
          </div>

          <nav className="hidden md:flex items-center justify-center gap-5 lg:gap-7 text-xs lg:text-sm font-medium justify-self-center whitespace-nowrap">
            <button onClick={() => scrollToSection("welcome")} className="hover:text-purple-500 transition cursor-pointer">Home</button>
            <button onClick={() => scrollToSection("about")} className="hover:text-purple-500 transition cursor-pointer">About</button>
            <button onClick={() => scrollToSection("techstack")} className="hover:text-purple-500 transition cursor-pointer">Skills</button>
            <button onClick={() => scrollToSection("education")} className="hover:text-purple-500 transition cursor-pointer">Education</button>
            <button onClick={() => scrollToSection("experience")} className="hover:text-purple-500 transition cursor-pointer">Experience</button>
            <button onClick={() => scrollToSection("projects")} className="hover:text-purple-500 transition cursor-pointer">Projects</button>
            <button onClick={() => scrollToSection("contact")} className="hover:text-purple-500 transition cursor-pointer">Contact</button>
          </nav>

          <div className="hidden md:flex gap-3 items-center justify-self-end">
            <SocialIcon icon={<Github size={18} />} link="https://github.com/VishwasPG12" darkMode={darkMode} />
            <SocialIcon icon={<Linkedin size={18} />} link="https://linkedin.com/in/vishwas-p-g-36749925a" darkMode={darkMode} />
            <SocialIcon icon={<Instagram size={18} />} link="https://instagram.com/vishwaspg_" darkMode={darkMode} />
            <SocialIcon icon={<Globe size={18} />} link="#" darkMode={darkMode} />
            <SocialIcon icon={<Download size={18} />} link="/vishwas_resume.pdf" darkMode={darkMode} />
            <button onClick={toggleTheme} className={`p-3 border rounded-full transition-all duration-300 cursor-pointer ${darkMode ? "border-gray-800 text-gray-400 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10" : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"}`}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-3 justify-self-end">
            <button onClick={toggleTheme} className={`p-2 border rounded-full ${darkMode ? "border-gray-800 text-gray-400" : "border-gray-300 text-gray-700"}`}>
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className={`p-2 border rounded-full ${darkMode ? "border-gray-800 text-gray-400" : "border-gray-300 text-gray-700"}`}>
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>
      </header>

      {mobileMenuOpen && (
        <div className={`fixed inset-0 z-40 flex flex-col justify-between pt-24 pb-10 px-8 ${darkMode ? "bg-black/95 text-white" : "bg-white/95 text-gray-900"} backdrop-blur-lg md:hidden transition-all duration-300`}>
          <nav className="flex flex-col gap-5 text-lg font-medium tracking-tight">
            <button onClick={() => scrollToSection("welcome")} className="text-left py-2 border-b border-gray-800">Home</button>
            <button onClick={() => scrollToSection("about")} className="text-left py-2 border-b border-gray-800">About</button>
            <button onClick={() => scrollToSection("techstack")} className="text-left py-2 border-b border-gray-800">Skills</button>
            <button onClick={() => scrollToSection("education")} className="text-left py-2 border-b border-gray-800">Education</button>
            <button onClick={() => scrollToSection("experience")} className="text-left py-2 border-b border-gray-800">Experience</button>
            <button onClick={() => scrollToSection("projects")} className="text-left py-2 border-b border-gray-800">Projects</button>
            <button onClick={() => scrollToSection("contact")} className="text-left py-2 border-b border-gray-800">Contact</button>
          </nav>
          
          <div className="flex flex-col gap-4">
            <div className="flex gap-4 justify-center items-center">
              <SocialIcon icon={<Github size={20} />} link="https://github.com/VishwasPG12" darkMode={darkMode} />
              <SocialIcon icon={<Linkedin size={20} />} link="https://linkedin.com/in/vishwas-p-g-36749925a" darkMode={darkMode} />
              <SocialIcon icon={<Instagram size={20} />} link="https://instagram.com/vishwaspg_" darkMode={darkMode} />
              <SocialIcon icon={<Globe size={20} />} link="#" darkMode={darkMode} />
              <SocialIcon icon={<Download size={20} />} link="/vishwas_resume.pdf" darkMode={darkMode} />
            </div>
            <p className="text-center text-xs text-gray-500">© {new Date().getFullYear()} Vishwas P G</p>
          </div>
        </div>
      )}

      <main className="relative z-10 select-none">
        
        <section id="welcome" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center text-center px-6">
          <div className="relative group mb-6">
            <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-purple-700 rounded-full blur-md opacity-40 group-hover:opacity-70 transition duration-500"></div>
            <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden border-2 border-purple-500/30">
              <img
                src="/profile2.png"
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>

          <div className="space-y-4 max-w-3xl">
            <span className={`${darkMode ? "text-purple-400" : "text-purple-600"} text-xs md:text-sm uppercase tracking-widest block font-bold`}>
              Welcome
            </span>
            <h1 className={`${darkMode ? "text-white" : "text-gray-900"} text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight leading-none`}>
              Hi, I'm{" "}
              <span className="bg-gradient-to-r from-purple-400 to-purple-600 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>
            <p className={`${darkMode ? "text-gray-200" : "text-gray-700"} text-lg md:text-xl font-medium tracking-wide`}>
              {profile.role}
            </p>
            <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-sm md:text-base max-w-xl mx-auto leading-relaxed`}>
              Focused on problem-solving, intuitive UI/UX design, visual editing, and building clean, efficient solutions.
            </p>
          </div>
        </section>

        <section id="about" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center px-6">
          <div className="max-w-3xl text-center space-y-6">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider">
              About Me
            </h2>
            <p className={`${darkMode ? "text-gray-200" : "text-gray-700"} text-lg md:text-xl lg:text-2xl font-normal leading-relaxed`}>
              I'm a Computer Science student at{" "}
              <span className={`font-semibold ${darkMode ? "text-purple-400" : "text-purple-600"}`}>
                {profile.college}
              </span>
              , passionate about building efficient and user-friendly web applications. I thrive on exploring modern technologies, tackling complex challenges, and delivering solutions that are both practical and elegant.
            </p>
          </div>
        </section>

        <section id="techstack" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center px-6">
          <div className="max-w-4xl w-full space-y-8">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider text-center">
              My Tech Stack
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { title: "Programming", tech: "Python, Java, SQL, C" },
                { title: "Web Technologies", tech: "HTML, CSS, JavaScript, React.js, Flask" },
                { title: "Databases", tech: "SQLite, MySQL" },
                { title: "Tools", tech: "VS Code, Git/GitHub, Android Studio, Figma, Canva" }
              ].map((item) => (
                <div key={item.title} className={`p-6 rounded-xl border ${darkMode ? "bg-black/60 border-gray-800" : "bg-gray-50 border-gray-200"}`}>
                  <p className={`${darkMode ? "text-purple-400" : "text-purple-600"} font-bold text-base md:text-lg mb-2`}>
                    {item.title}
                  </p>
                  <p className={`${darkMode ? "text-gray-200" : "text-gray-700"} text-sm md:text-base font-medium`}>{item.tech}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="education" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center px-6 py-16 md:py-0">
          <div className="max-w-4xl w-full space-y-8">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider text-center">
              Academic Journey
            </h2>
            
            <div className="relative border-l-2 border-purple-500/30 ml-4 md:ml-6 space-y-8 md:space-y-12">
              {[
                {
                  institution: "Saint Joseph Engineering College, Mangalore",
                  degree: "B.E. in Computer Science and Engineering",
                  duration: "2022 – 2026",
                  score: "CGPA: 8.6/10"
                },
                {
                  institution: "Sarojini Madhusudan Kushe PU College, Mangalore",
                  degree: "PCMB Stream",
                  duration: "2020 – 2022",
                  score: "Percentage: 87.25%"
                },
                {
                  institution: "Shree Saraswathi Vidyalaya, Kanyana",
                  degree: "SSLC",
                  duration: "2020",
                  score: "Percentage: 95.52%"
                }
              ].map((edu, idx) => (
                <div key={idx} className="relative pl-6 md:pl-10 group">
                  <div className={`absolute -left-[13px] top-1 p-1 rounded-full border-2 transition-colors duration-300 ${darkMode ? "bg-black border-purple-500 text-purple-400 group-hover:bg-purple-500 group-hover:text-white" : "bg-white border-purple-600 text-purple-600 group-hover:bg-purple-600 group-hover:text-white"}`}>
                    <GraduationCap size={14} />
                  </div>
                  
                  <div className={`p-5 md:p-6 rounded-xl border transition-all duration-300 ${darkMode ? "bg-black/60 border-gray-800 hover:border-purple-500/20" : "bg-gray-50 border-gray-200 hover:border-purple-600/20"}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                      <h3 className={`text-base md:text-lg font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                        {edu.institution}
                      </h3>
                      <span className="text-purple-400 text-xs md:text-sm font-semibold whitespace-nowrap">
                        {edu.duration}
                      </span>
                    </div>
                    <p className={`text-sm md:text-base ${darkMode ? "text-gray-300" : "text-gray-700"} font-medium mb-1`}>
                      {edu.degree}
                    </p>
                    <p className="text-xs md:text-sm text-gray-500 font-semibold uppercase tracking-wider">
                      {edu.score}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="experience" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center px-6">
          <div className="max-w-4xl w-full space-y-8">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider text-center">
              Internship Experience
            </h2>
            
            <div className={`p-6 md:p-10 rounded-2xl border transition-all duration-300 ${darkMode ? "bg-black/60 border-gray-800 hover:border-purple-500/20" : "bg-gray-50 border-gray-200 hover:border-purple-600/20"}`}>
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b pb-4 mb-6 border-gray-700/20">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
                    <Briefcase size={24} />
                  </div>
                  <div>
                    <h3 className={`text-xl md:text-2xl font-bold ${darkMode ? "text-white" : "text-gray-900"}`}>
                      Dregal i Pvt. Ltd.
                    </h3>
                    <p className="text-purple-400 text-sm md:text-base font-medium">Full-Stack Web Development Intern</p>
                  </div>
                </div>
                <div className="md:text-right">
                  <p className={`text-sm font-semibold ${darkMode ? "text-gray-200" : "text-gray-700"}`}>Jan 2026 – May 2026</p>
                  <p className="text-gray-500 text-xs">Mangaluru, India</p>
                </div>
              </div>

              <ul className={`space-y-4 text-sm md:text-base leading-relaxed list-disc pl-5 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
                <li>
                  Developed a <span className="text-purple-400 font-medium">MERN stack</span> e-commerce platform with persistent architecture, secure user authentication, Razorpay payments, and Cloudinary media hosting.
                </li>
                <li>
                  Implemented automated post-purchase workflows generating GST-compliant PDF invoices via <span className="text-purple-400 font-medium">Brevo</span> and utilized <span className="text-purple-400 font-medium">Groq AI</span> inside an Admin Dashboard.
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section id="projects" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center px-4 overflow-y-auto py-20 lg:py-0">
          <div className="max-w-6xl w-full space-y-6">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider text-center">
              Featured Engineering Projects
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[65vh] overflow-y-auto px-2 py-2">
              {[
                {
                  "title": "Veesho – AI E-Commerce",
                  "tags": ["React", "Node.js", "MongoDB", "Groq AI"],
                  "description": "Full-stack marketplace with dynamic admin metrics and automated copywriting. Core dual-layer guarding system.",
                  "codeLink": "https://github.com/VishwasPG12/e-commerce"
                },
                {
                  "title": "Solace – AI Wellness Companion",
                  "tags": ["MERN Stack", "Groq AI", "Tailwind v4", "Bento Grid"],
                  "description": "Ultra-low-latency wellness platform featuring Llama 3 models. Implemented context-aware state routing alongside automated crisis-keyword trigger filters.",
                  "codeLink": "https://github.com/VishwasPG12/Solace"
                },
                {
                  "title": "Lumen – Knowledge Vault",
                  "tags": ["React", "Node.js", "Groq AI", "MongoDB"],
                  "description": "An AI-driven 'second brain' archiving web information with Llama 3.3. Configured with a modular grid interface.",
                  "codeLink": "https://github.com/VishwasPG12/Lumen"
                },
                {
                  "title": "Resume Ranker",
                  "tags": ["Python", "Streamlit", "scikit-learn"],
                  "description": "An AI-powered screening tool processing text metrics. Uses custom vector models to rank uploads cleanly.",
                  "codeLink": "https://github.com/VishwasPG12/Resume_Ranker"
                },
                {
                  "title": "SecureQRFileShare",
                  "tags": ["Python", "Crypto", "QR Code"],
                  "description": "High defense cyber platform deploying offline key exchanges along with structural crypto protocols.",
                  "codeLink": "https://github.com/VishwasPG12/SecureQRFileShare"
                },
                {
                  "title": "EduRural",
                  "tags": ["Android", "Supabase", "SQLite"],
                  "description": "Offline-first custom learning application. Native structure optimized for low connectivity.",
                  "codeLink": "https://github.com/VishwasPG12/EduRural"
                }
              ].map((project) => (
                <ProjectCard key={project.title} darkMode={darkMode} {...project} />
              ))}
            </div>

            <div className="flex justify-center pt-2">
              <a 
                href="https://github.com/VishwasPG12" 
                target="_blank" 
                rel="noreferrer"
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer ${darkMode ? "bg-black border-gray-800 text-purple-400 hover:border-purple-400 hover:text-white hover:bg-purple-500/10" : "bg-white border-gray-300 text-purple-600 hover:border-purple-600 hover:bg-purple-50/50"}`}
              >
                View All Projects on GitHub <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </section>

        <section id="contact" className="portfolio-page min-h-screen w-full flex flex-col items-center justify-center text-center px-6 relative">
          <div className="space-y-12 max-w-3xl w-full z-10">
            <h2 className="text-purple-400 text-xs md:text-sm font-bold uppercase tracking-wider">
              Contact
            </h2>
            
            <div className="flex flex-col gap-12">
              
              <div className="grid grid-cols-2 gap-8 max-w-2xl mx-auto w-full">
                
                <a 
                  href={`mailto:${profile.email}?subject=Portfolio%20Inquiry`}
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`p-4 rounded-full border transition-all duration-300 ${darkMode ? "bg-black/40 border-gray-800 text-gray-400 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:bg-purple-500/10" : "bg-gray-50 border-gray-200 text-gray-600 group-hover:border-purple-600 group-hover:text-purple-600 group-hover:bg-purple-200/20"}`}>
                    <Mail size={24} />
                  </div>
                  <span className={`text-xs md:text-sm font-medium transition truncate max-w-[180px] sm:max-w-xs ${darkMode ? "text-gray-400 group-hover:text-purple-400" : "text-gray-600 group-hover:text-purple-600"}`}>
                    {profile.email}
                  </span>
                </a>

                <a 
                  href="tel:+919633091802"
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`p-4 rounded-full border transition-all duration-300 ${darkMode ? "bg-black/40 border-gray-800 text-gray-400 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:bg-purple-500/10" : "bg-gray-50 border-gray-200 text-gray-600 group-hover:border-purple-600 group-hover:text-purple-600 group-hover:bg-purple-200/20"}`}>
                    <Phone size={24} />
                  </div>
                  <span className={`text-xs md:text-sm font-medium transition ${darkMode ? "text-gray-400 group-hover:text-purple-400" : "text-gray-600 group-hover:text-purple-600"}`}>
                    +91 96330 91802
                  </span>
                </a>

              </div>

              <div className="grid grid-cols-3 gap-4 max-w-xl mx-auto w-full border-t pt-12 border-gray-800/30">
                
                <a 
                  href="https://github.com/VishwasPG12"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`p-4 rounded-full border transition-all duration-300 ${darkMode ? "bg-black/40 border-gray-800 text-gray-400 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:bg-purple-500/10" : "bg-gray-50 border-gray-200 text-gray-600 group-hover:border-purple-600 group-hover:text-purple-600 group-hover:bg-purple-200/20"}`}>
                    <Github size={24} />
                  </div>
                  <span className={`text-xs md:text-sm font-semibold transition ${darkMode ? "text-gray-400 group-hover:text-purple-400" : "text-gray-600 group-hover:text-purple-600"}`}>
                    GitHub
                  </span>
                </a>

                <a 
                  href="https://linkedin.com/in/vishwas-p-g-36749925a"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`p-4 rounded-full border transition-all duration-300 ${darkMode ? "bg-black/40 border-gray-800 text-gray-400 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:bg-purple-500/10" : "bg-gray-50 border-gray-200 text-gray-600 group-hover:border-purple-600 group-hover:text-purple-600 group-hover:bg-purple-200/20"}`}>
                    <Linkedin size={24} />
                  </div>
                  <span className={`text-xs md:text-sm font-semibold transition ${darkMode ? "text-gray-400 group-hover:text-purple-400" : "text-gray-600 group-hover:text-purple-600"}`}>
                    LinkedIn
                  </span>
                </a>

                <a 
                  href="https://instagram.com/vishwaspg_"
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-col items-center gap-2 group cursor-pointer"
                >
                  <div className={`p-4 rounded-full border transition-all duration-300 ${darkMode ? "bg-black/40 border-gray-800 text-gray-400 group-hover:border-purple-400 group-hover:text-purple-400 group-hover:bg-purple-500/10" : "bg-gray-50 border-gray-200 text-gray-600 group-hover:border-purple-600 group-hover:text-purple-600 group-hover:bg-purple-200/20"}`}>
                    <Instagram size={24} />
                  </div>
                  <span className={`text-xs md:text-sm font-semibold transition ${darkMode ? "text-gray-400 group-hover:text-purple-400" : "text-gray-600 group-hover:text-purple-600"}`}>
                    Instagram
                  </span>
                </a>

              </div>

            </div>

            <div className={`flex items-center justify-center gap-2 text-sm tracking-wide pt-4 ${darkMode ? "text-gray-400" : "text-gray-600"}`}>
              <MapPin size={16} className="text-purple-500" />
              <span>{profile.location}</span>
            </div>
          </div>

          <footer className="absolute bottom-6 left-0 right-0 text-center">
            <p className={`text-xs ${darkMode ? "text-gray-600" : "text-gray-400"}`}>
              &copy; {new Date().getFullYear()} {profile.name}. Handcrafted with React & Tailwind.
            </p>
          </footer>
        </section>
      </main>
    </div>
  );
}

function ProjectCard({ title, description, codeLink, tags, darkMode }) {
  return (
    <div className={`rounded-xl p-5 flex flex-col justify-between border transition-all duration-300 text-left ${darkMode ? "bg-black/60 border-gray-800 hover:border-purple-500/40" : "bg-white border-gray-200 hover:border-purple-600/40"}`}>
      <div>
        <h3 className={`text-base md:text-lg font-bold mb-1 ${darkMode ? "text-white" : "text-gray-900"}`}>
          {title}
        </h3>
        
        <div className="flex flex-wrap gap-1.5 mb-3">
          {tags && tags.map(tag => (
            <span key={tag} className={`text-[10px] px-2 py-0.5 rounded-md font-medium ${darkMode ? "bg-gray-900 text-purple-300" : "bg-purple-50 text-purple-600"}`}>
              {tag}
            </span>
          ))}
        </div>

        <p className={`text-xs md:text-sm mb-4 line-clamp-4 ${darkMode ? "text-gray-300" : "text-gray-600"}`}>
          {description}
        </p>
      </div>

      <a
        href={codeLink}
        target="_blank"
        rel="noreferrer"
        className={`w-full text-center inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition cursor-pointer ${darkMode ? "bg-gray-900 text-white hover:bg-gray-800" : "bg-gray-100 text-gray-900 hover:bg-gray-200"}`}
      >
        <Github size={12} /> Source Code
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
      className={`p-2.5 border rounded-full transition-all duration-300 cursor-pointer ${darkMode ? "border-gray-800 text-gray-400 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10" : "border-gray-300 text-gray-600 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"}`}
    >
      {icon}
    </a>
  );
}