import React, { useState, useEffect } from "react";
import { Github, Linkedin, Globe, Download, Sun, Moon } from "lucide-react";

export default function App() {
  const [time, setTime] = useState(new Date());
  const [darkMode, setDarkMode] = useState(true); // true = dark, false = light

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

  // Toggle theme
  const toggleTheme = () => setDarkMode(!darkMode);

  return (
    <div className={`${darkMode ? "bg-black text-gray-400" : "bg-white text-gray-800"} min-h-screen font-sans transition-colors duration-500`}>

      {/* ================= FIXED HEADER ================= */}
      <header className={`${darkMode ? "bg-black/80 border-gray-800" : "bg-white/80 border-gray-300"} fixed top-0 left-0 right-0 z-50 backdrop-blur border-b transition-colors duration-500`}>
        <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">

          {/* Time (Left) */}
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

          {/* Social Icons (Right) */}
          <div className="flex gap-4 items-center">
            <SocialIcon icon={<Github size={18} />} link="https://github.com/VishwasPG12" darkMode={darkMode} />
            <SocialIcon icon={<Linkedin size={18} />} link="https://linkedin.com/in/vishwas-p-g-36749925a" darkMode={darkMode} />
            <SocialIcon icon={<Globe size={18} />} link="#" darkMode={darkMode} />
            <SocialIcon icon={<Download size={18} />} link="#" darkMode={darkMode} />

            {/* Theme Toggle */}
            <button onClick={toggleTheme} className={`p-3 border rounded-full transition-all duration-300 ${darkMode ? "border-gray-800 text-gray-500 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10" : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"}`}>
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <main className="pt-32 px-6 transition-colors duration-500">
        <div className="max-w-4xl mx-auto space-y-14">

          {/* PROFILE + NAME */}
          <section className="flex flex-col items-center text-center space-y-6">

            {/* Profile Image */}
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/40 to-purple-700/40 rounded-full blur opacity-2000"></div>
              <div className="relative w-40 h-40 rounded-full overflow-hidden border border-gray-40">
                <img
                  src="/profile2.png"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            </div>

            {/* Name + Role */}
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

          {/* ABOUT + SKILLS */}
          <section className="space-y-10">

            {/* About */}
            <div className="space-y-4">
              <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
                About Me
              </h2>
              <p className={`${darkMode ? "text-gray-400" : "text-gray-600"} text-sm leading-relaxed`}>
              I'm a Computer Science student at{" "}
              <span className={`${darkMode ? "text-gray-200" : "text-gray-800"}`}>{profile.college}</span>, passionate about building efficient and user-friendly web applications. I thrive on exploring modern technologies, tackling complex challenges, and delivering solutions that are both practical and elegant.
              </p>
            </div>

            {/* Skills */}
            <div className="space-y-6">
              <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
                My Tech Stack
              </h2>

              <div className={`${darkMode ? "text-gray-400" : "text-gray-700"} space-y-4 text-sm`}>

                {/* Programming */}
                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>Programming</p>
                  <p>Python, Java, C</p>
                </div>

                {/* Web Technologies */}
                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>Web Technologies</p>
                  <p>HTML, CSS, JavaScript, React.js, Flask</p>
                </div>

                {/* Databases */}
                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>Databases</p>
                  <p>SQLite, MySQL</p>
                </div>

                {/* Tools */}
                <div>
                  <p className={`${darkMode ? "text-gray-300" : "text-gray-600"} font-medium mb-1`}>Tools</p>
                  <p>VS Code, Git/GitHub, Android Studio, Figma, Canva</p>
                </div>

              </div>
            </div>
          </section>

          {/* ================= PROJECTS ================= */}
<section className="space-y-10">

  {/* Heading — aligned with Tech Stack & Contact */}
  <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
    Projects
  </h2>

  {/* Grid — SAME width as everything else */}
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

    <ProjectCard
      darkMode={darkMode}
      title="Expense Tracker"
      tags={["React", "Node.js", "Express", "MongoDB", "Vercel", "Render"]}
      description="MERN-based expense tracking app with secure CRUD operations."
      codeLink="https://github.com/VishwasPG12/expense-tracker"
    />

    <ProjectCard
      darkMode={darkMode}
      title="Resume Ranker"
      tags={["Python", "Streamlit", "scikit-learn"]}
      description="AI tool for resume–job description similarity scoring."
      codeLink="https://github.com/VishwasPG12/Resume_Ranker"
    />

    <ProjectCard
      darkMode={darkMode}
      title="SecureQRFileShare"
      tags={["Python", "Streamlit", "PyCryptodome", "QR Code"]}
      description="AES-256 encrypted file sharing with offline key exchange."
      codeLink="https://github.com/VishwasPG12/SecureQRFileShare"
    />

    <ProjectCard
      darkMode={darkMode}
      title="Link Me"
      tags={["Android Studio", "Java"]}
      description="Android app to centralize websites and social links."
      codeLink="#"
    />

    <ProjectCard
      darkMode={darkMode}
      title="EduRural"
      tags={["Android Studio", "TensorFlow Lite", "SQLite"]}
      description="Offline AI learning app for rural students."
      codeLink="https://github.com/VishwasPG12/EduRural"
    />

  </div>
</section>
{/* ================= PROJECTS END ================= */}


          <section className="space-y-3 pb-10">
  <h2 className="text-purple-400 text-sm font-bold uppercase tracking-wider">
    Contact
  </h2>

  <a
    href={`mailto:${profile.email}?subject=Portfolio%20Inquiry&body=Hi%20Vishwas,%0A%0AI%20came%20across%20your%20portfolio...`}
    className={`block ${darkMode ? "text-gray-300 hover:text-purple-400" : "text-gray-700 hover:text-purple-600"} text-sm transition`}
  >
    {profile.email}
  </a>

  <p className={`${darkMode ? "text-gray-300" : "text-gray-700"} text-sm`}>
    {profile.location}
  </p>
</section>


        </div>
      </main>
    </div>
  );
}

function ProjectCard({ title, tags, description, codeLink, darkMode }) {
  return (
    <div
      className={`rounded-2xl p-6 flex flex-col justify-between border transition-all duration-300
      ${
        darkMode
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
          className={`text-sm mb-5
          ${darkMode ? "text-gray-400" : "text-gray-600"}`}
        >
          {description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {tags.map(tag => (
            <span
              key={tag}
              className={`text-[11px] px-3 py-1 rounded-md border
              ${
                darkMode
                  ? "bg-gray-900 text-gray-300 border-gray-700"
                  : "bg-gray-100 text-gray-700 border-gray-300"
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <a
  href={codeLink}
  target="_blank"
  rel="noreferrer"
  className={`w-fit inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition
  ${
    darkMode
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
      className={`p-3 border rounded-full transition-all duration-300 ${
        darkMode
          ? "border-gray-800 text-gray-500 hover:border-purple-400 hover:text-purple-400 hover:bg-purple-500/10"
          : "border-gray-300 text-gray-700 hover:border-purple-600 hover:text-purple-600 hover:bg-purple-200/20"
      }`}
    >
      {icon}
    </a>
  );
}
