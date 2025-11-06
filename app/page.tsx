"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { motion } from "framer-motion";

type FormData = {
  name: string;
  email: string;
  message: string;
};

export default function Home() {
  const [formData, setFormData] = useState<FormData>({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-900 to-black text-gray-100 scroll-smooth relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-900/20 via-transparent to-purple-900/20 animate-pulse blur-3xl"></div>
      <div className="absolute -top-32 left-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute top-1/3 right-1/3 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-ping"></div>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-black/50 backdrop-blur-md shadow-md z-50 py-4 px-8 flex justify-between items-center">
        <h1 className="text-xl font-bold text-cyan-400">Kevin Kaaru</h1>
        <div className="space-x-6 text-gray-300 font-medium">
          <a href="#home" className="hover:text-cyan-400 transition">Home</a>
          <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
          <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
          <a href="#about" className="hover:text-cyan-400 transition">About</a>
          <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center text-center py-40 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-6 z-10"
        >
          <div className="w-36 h-36 rounded-full border-4 border-cyan-400 shadow-lg overflow-hidden mb-4">
            <img src="/profile.jpg" alt="Profile" className="w-full h-full object-cover" />
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-5xl md:text-6xl font-extrabold mb-4 text-white z-10">
          Kevin Kaaru
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="text-lg md:text-xl text-gray-300 mb-6 z-10">
          Software Developer (React | Next.js | Tailwind CSS)
        </motion.p>
        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.8 }} className="max-w-2xl text-gray-400 mb-8 z-10">
          Building modern, responsive, and automated web solutions using React, Next.js, Tailwind CSS, and AI tools.
        </motion.p>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.8 }} className="flex gap-4 z-10">
          <a href="#projects" className="px-6 py-3 bg-cyan-500 text-black font-medium rounded-xl hover:bg-cyan-400 transition">View Projects</a>
          <a href="#contact" className="px-6 py-3 border border-cyan-400 text-cyan-400 rounded-xl hover:bg-cyan-400 hover:text-black transition">Contact Me</a>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 bg-gray-900 px-6 md:px-20 relative z-10">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">Projects</h2>
        <div className="grid md:grid-cols-2 gap-10 max-w-5xl mx-auto">
          {[
            {
              title: "Astralbyte",
              desc: "A modern tech company landing page built with React and Next.js, focusing on clean design and performance.",
              code: "https://github.com/KevinKaaru/astralbyte",
              demo: "https://astralbyte.vercel.app",
            },
            {
              title: "Kaaru Real Estate",
              desc: "A responsive real estate web app built with React and Tailwind CSS, featuring property listings and a modern UI.",
              code: "https://github.com/KevinKaaru/kaaru-real-estate",
              demo: "https://kaaru-real-estate.vercel.app",
            },
          ].map((project) => (
            <motion.div whileHover={{ scale: 1.03 }} key={project.title} className="bg-gray-800 p-6 rounded-2xl shadow-lg hover:shadow-cyan-500/30 transition">
              <h3 className="text-2xl font-semibold text-white mb-2">{project.title}</h3>
              <p className="text-gray-400 mb-4">{project.desc}</p>
              <div className="flex gap-4">
                <a href={project.code} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 font-medium hover:underline">Code</a>
                <a href={project.demo} target="_blank" rel="noopener noreferrer" className="text-sm text-cyan-400 font-medium hover:underline">Live Demo</a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 md:px-20 bg-gradient-to-b from-black to-gray-900 relative z-10">
        <h2 className="text-3xl font-bold text-center text-cyan-400 mb-12">Skills</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-w-5xl mx-auto text-center">
          {["React", "Next.js", "Tailwind CSS", "Java", "Spring Boot", "MySQL", "n8n", "Git", "Cloud Deployment"].map((skill) => (
            <motion.div key={skill} whileHover={{ scale: 1.05 }} className="bg-gray-800 text-gray-200 p-4 rounded-xl shadow-md border border-gray-700 hover:border-cyan-400 hover:text-cyan-400 transition">
              {skill}
            </motion.div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-900 px-6 md:px-20 text-center max-w-3xl mx-auto relative z-10">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">About Me</h2>
        <p className="text-gray-400 leading-relaxed">
          I’m Kevin Kaaru, a Software Developer focused on creating modern, scalable, and user-friendly web applications. I specialize in front-end design and automation tools that make businesses more efficient.
        </p>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 bg-gradient-to-b from-gray-900 to-black px-6 md:px-20 text-center relative z-10">
        <h2 className="text-3xl font-bold text-cyan-400 mb-6">Contact Me</h2>
        {!submitted ? (
          <form onSubmit={handleSubmit} className="max-w-md mx-auto bg-gray-800 p-8 rounded-2xl shadow-lg space-y-4">
            <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required className="w-full bg-gray-900 border border-gray-700 text-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required className="w-full bg-gray-900 border border-gray-700 text-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400" />
            <textarea name="message" placeholder="Your Message" value={formData.message} onChange={handleChange} required rows={4} className="w-full bg-gray-900 border border-gray-700 text-gray-200 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-cyan-400"></textarea>
            <button type="submit" className="w-full bg-cyan-500 text-black py-3 rounded-lg font-medium hover:bg-cyan-400 transition">Send Message</button>
          </form>
        ) : (
          <p className="text-green-400 font-medium">Thank you! Your message has been received.</p>
        )}
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 text-sm border-t border-gray-800 relative z-10">
        © {new Date().getFullYear()} Kevin Kaaru. All rights reserved.
      </footer>
    </main>
  );
}