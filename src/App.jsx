import React, { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="font-sans bg-gradient-to-br from-pink-50 via-purple-50 to-blue-50 text-gray-800 scroll-smooth selection:bg-pink-400 selection:text-white">

      {/* ================= NAVBAR ================= */}
      <nav className="fixed w-full top-0 z-50 bg-white/80 backdrop-blur-xl shadow-lg border-b border-gray-200">
        <div className="container mx-auto flex justify-between items-center p-4">
          <h1 className="text-3xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Goswami Karishma
          </h1>

          <ul className="hidden md:flex gap-8 font-medium">
            <li><a href="#home" className="hover:text-pink-500 transition">Home</a></li>
            <li><a href="#about" className="hover:text-pink-500 transition">About</a></li>
            <li><a href="#skills" className="hover:text-pink-500 transition">Skills</a></li>
            <li><a href="#portfolio" className="hover:text-pink-500 transition">Projects</a></li>
            <li><a href="#contact" className="hover:text-pink-500 transition">Contact</a></li>
          </ul>

          <button
            className="md:hidden text-3xl "
            onClick={() => setIsOpen(!isOpen)}
          >
            ☰
          </button>
        </div>

        {isOpen && (
          <ul className="md:hidden bg-white text-center py-6 space-y-4 shadow-lg">
            <li><a className="hover:text-pink-500 transition"  href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
            <li><a className="hover:text-pink-500 transition" href="#about" onClick={() => setIsOpen(false)}>About</a></li>
            <li><a className="hover:text-pink-500 transition" href="#skills" onClick={() => setIsOpen(false)}>Skills</a></li>
            <li><a className="hover:text-pink-500 transition" href="#portfolio" onClick={() => setIsOpen(false)}>Projects</a></li>
            <li><a className="hover:text-pink-500 transition" href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          </ul>
        )}
      </nav>

      {/* ================= HERO ================= */}
      <section id="home" className="relative h-screen flex items-center justify-center text-center pt-20 overflow-hidden">

        <div className="absolute w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 top-20 left-10 animate-pulse"></div>
        <div className="absolute w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 bottom-20 right-10 animate-pulse"></div>

        <div className="relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Hi, I'm{" "}
            <span className="bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent animate-pulse">
              Goswami Karishma
            </span>
          </h2>

          <p className="text-xl text-gray-600 mb-8">
            Frontend Developer | React Enthusiast | BCA Graduate
          </p>

          <div className="flex justify-center gap-6">
            <a
              href="mailto:goshwamikrishna4@gmail.com"
              className="px-8 py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-medium shadow-xl hover:shadow-2xl hover:scale-110 transition duration-500"
            >
              Hire Me
            </a>

            <a
              href="https://github.com/karigoswami/finalproject"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full border border-purple-500 text-purple-600 font-medium hover:bg-purple-500 hover:text-white transition duration-500"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>

      {/* ================= ABOUT ================= */}
      <section id="about" className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-6 text-purple-600">About Me</h2>
        <p className="max-w-3xl mx-auto text-gray-600 text-lg">
          I am a passionate Frontend Developer from Surat, Gujarat. I completed my 
          Bachelor of Computer Applications (BCA) in 2024. I have hands-on experience 
          in HTML5, CSS3, JavaScript, Bootstrap, and React.js. I completed my 
          Frontend Development Internship at Tops Technologies (2025). 
          I enjoy building responsive, clean, and user-friendly websites 
          and I am eager to grow with a professional development team.
        </p>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="py-20 bg-white text-center">
        <h2 className="text-4xl font-bold mb-12 text-purple-600">My Skills</h2>

        <div className="grid md:grid-cols-3 gap-8 container mx-auto px-6">
          {[
            "HTML5 & Semantic Tags",
            "CSS3, Flexbox, Grid",
            "JavaScript (DOM & Events)",
            "React.js (Components, Props, State)",
            "Bootstrap",
            "Git & GitHub",
            "Responsive Design",
            "Communication Skills"
          ].map((skill, i) => (
            <div key={i} className="bg-gradient-to-br from-pink-100 to-purple-100 p-6 rounded-xl shadow-md hover:scale-105 transition">
              <h3 className="text-lg font-semibold text-purple-700">{skill}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="portfolio" className="py-20 text-center">
        <h2 className="text-4xl font-bold mb-12 text-purple-600">My Projects</h2>

        <div className="grid md:grid-cols-3 gap-8 container mx-auto px-6">
          {[
            {
              title: "Farmers Information Website",
              tech: "HTML5, CSS3, Responsive Design"
            },
            {
              title: "Radhakrishna Restaurant Website",
              tech: "HTML5, CSS3, Google Maps Integration"
            },
            {
              title: "Radhakrishna React App",
              tech: "React.js | Admin & User Panel | CRUD"
            }
          ].map((project, i) => (
            <div key={i} className="bg-white/40 backdrop-blur-lg p-8 rounded-2xl shadow-lg hover:shadow-2xl hover:-translate-y-3 transition duration-500">
              <h3 className="text-2xl font-semibold mb-4 text-pink-500">
                {project.title}
              </h3>
              <p className="text-gray-600">{project.tech}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= CONTACT ================= */}
     <section id="contact" className="py-20 text-center"> <h2 className="text-4xl font-bold mb-8 text-purple-600"> Contact Me </h2> <form className="max-w-md mx-auto flex flex-col gap-5 px-6 bg-white/40 backdrop-blur-lg p-8 rounded-2xl shadow-lg"> <input type="text" placeholder="Your Name" className="p-3 rounded-lg border focus:ring-2 focus:ring-pink-400 outline-none" /> <input type="email" placeholder="Your Email" className="p-3 rounded-lg border focus:ring-2 focus:ring-pink-400 outline-none" /> <textarea placeholder="Your Message" className="p-3 rounded-lg border focus:ring-2 focus:ring-pink-400 outline-none" ></textarea> <button className="py-3 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 text-white font-semibold shadow-lg hover:scale-105 transition duration-300"> Send Message </button> </form> </section>

      {/* ================= FOOTER ================= */}
      <footer className="bg-gradient-to-r from-purple-500 to-pink-500 text-white text-center p-6">
        <p>© 2026 Goswami Karishma | Frontend Developer | Surat, Gujarat</p>
      </footer>

    </div>
  );
}

export default App;