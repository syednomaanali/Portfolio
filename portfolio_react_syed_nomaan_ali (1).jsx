import React from "react";
import { motion } from "framer-motion";

// Single-file React portfolio component (TailwindCSS required)
// Usage: Drop this component into a Create React App / Next.js page.
// - Ensure TailwindCSS is configured in the project
// - Install framer-motion: `npm i framer-motion`

export default function Portfolio() {
  const brandColor = "#1A73E8";

  const projects = [
    {
      id: 1,
      title: "E-Commerce Website",
      desc: "Responsive multi-page e-commerce layout built with Bootstrap-style components and optimized UI.",
      img: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?w=1200&q=80",
      tags: ["HTML", "CSS", "Bootstrap"]
    },
    {
      id: 2,
      title: "Responsive Website Layout",
      desc: "Mobile-first layout using a modular component approach and reusable utility classes.",
      img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=80",
      tags: ["HTML", "CSS", "Responsive"]
    },
    {
      id: 3,
      title: "Functional Calculator",
      desc: "Interactive calculator with robust input validation and modular JS code structure.",
      img: "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?w=1200&q=80",
      tags: ["JavaScript", "UI"]
    },
    {
      id: 4,
      title: "Weather Forecast App",
      desc: "Real-time weather data using OpenWeather API with async/await and graceful error handling.",
      img: "https://images.unsplash.com/photo-1501973801540-537f08ccae7b?w=1200&q=80",
      tags: ["API", "JavaScript"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Logo color={brandColor} />
            <div>
              <h1 className="text-xl font-semibold">Syed Nomaan Ali</h1>
              <p className="text-sm text-gray-600">Web Developer • HTML • CSS • JavaScript • Angular • .NET • SQL</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="/files/Syed_Nomaan_Ali_Resume_Modern_DetailedSkills.pdf"
              download
              className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-md shadow hover:bg-blue-700"
            >
              Download Resume
            </a>
            <a href="#contact" className="text-sm text-blue-600 hover:underline">Contact</a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="max-w-6xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-8">
        <motion.div
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <h2 className="text-3xl md:text-4xl font-bold" style={{ color: brandColor }}>
            Hi, I'm <span className="text-gray-800">Syed</span>
          </h2>
          <p className="mt-4 text-gray-700 leading-relaxed">
            I build responsive, accessible, and high-performance web applications. I focus on clean code,
            efficient UI, and measurable improvements in performance and SEO.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#projects" className="px-4 py-2 bg-blue-50 text-blue-700 rounded-md border border-blue-100">See Projects</a>
            <a href="#contact" className="px-4 py-2 bg-gray-900 text-white rounded-md">Get in Touch</a>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <div className="bg-white p-6 rounded-2xl shadow-md">
            <h3 className="text-lg font-semibold mb-3">Key Skills</h3>
            <div className="grid grid-cols-2 gap-2">
              <Skill name="HTML5" />
              <Skill name="CSS3" />
              <Skill name="JavaScript (ES6+)" />
              <Skill name="Angular" />
              <Skill name="Bootstrap" />
              <Skill name=".NET" />
              <Skill name="REST APIs" />
              <Skill name="SQL" />
            </div>
          </div>
        </motion.div>
      </section>

      {/* Projects gallery */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-semibold mb-6" style={{ color: brandColor }}>Projects</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <motion.div
              key={p.id}
              whileHover={{ y: -6 }}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <img src={p.img} alt={p.title} className="w-full h-44 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-lg">{p.title}</h3>
                <p className="mt-2 text-sm text-gray-600">{p.desc}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {p.tags.map((t) => (
                    <span key={t} className="text-xs bg-gray-100 px-2 py-1 rounded">{t}</span>
                  ))}
                </div>
                <div className="mt-4 flex gap-3">
                  <a href="#" className="text-sm text-blue-600 hover:underline">View Code</a>
                  <a href="#" className="text-sm text-gray-600 hover:underline">Live Demo</a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* About & Skills deep-dive */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-3">About Me</h3>
            <p className="text-gray-700">I am a Web Developer experienced in building full-featured web applications. I focus on creating
            fast, accessible, and maintainable code. I enjoy working on projects that require both solid front-end
            engineering and reliable back-end integration.</p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-lg font-semibold mb-3">Detailed Skills</h3>
            <ul className="text-gray-700 space-y-2 list-disc list-inside">
              <li><b>HTML5 & CSS3:</b> Semantic markup, accessibility, flexbox & grid layouts, animations.</li>
              <li><b>JavaScript (ES6+):</b> Modular code, async/await, fetch API, event-driven UI.</li>
              <li><b>Angular:</b> Component architecture, services, routing, reactive patterns.</li>
              <li><b>.NET & REST APIs:</b> Backend logic, data endpoints, session & auth handling.</li>
              <li><b>SQL & Databases:</b> Joins, queries, indexing, schema design.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h3 className="text-lg font-semibold mb-3">Contact</h3>
          <p className="text-gray-700">Email: <b>syednomaanali002@gmail.com</b></p>
          <p className="text-gray-700 mt-2">Phone: <b>+91 95952 03399</b></p>
          <div className="mt-4">
            <a href="mailto:syednomaanali002@gmail.com" className="inline-block px-4 py-2 bg-blue-600 text-white rounded-md">Email Me</a>
          </div>
        </div>
      </section>

      <footer className="bg-gray-900 text-white py-6 mt-12">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p>© {new Date().getFullYear()} Syed Nomaan Ali • Built with React</p>
        </div>
      </footer>
    </div>
  );
}

function Logo({ color = "#1A73E8" }) {
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="0" y="0" width="24" height="24" rx="6" fill={color} />
      <path d="M7 12h10M7 8h10M7 16h6" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Skill({ name }) {
  return (
    <div className="px-3 py-2 bg-gray-50 rounded-md border border-gray-100 text-sm">{name}</div>
  );
}

/*
  INSTRUCTIONS:
  - Replace project images, 'View Code' and 'Live Demo' links with your actual URLs.
  - Place your resume PDF at /public/files/Syed_Nomaan_Ali_Resume_Modern_DetailedSkills.pdf or change the href to your hosted file.
  - Requires TailwindCSS for styles. If you don't use Tailwind, wrap this in a simple CSS file or use inline styles.
  - To add animations, tweak framer-motion props used in motion.div.
*/
