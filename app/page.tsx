"use client";
import { motion } from "framer-motion";

export default function Portfolio() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="flex flex-col items-center justify-center h-screen text-center bg-gray-900 text-white">
        <motion.h1
          className="text-5xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Hi, I'm <span className="text-blue-400">Anupalli Hemakrishna Reddy</span>
        </motion.h1>
        <p className="text-lg text-gray-300">
          MERN Stack Developer | Full Stack Engineer | Open Source Enthusiast
        </p>
      </section>

      {/* About Me */}
      <section id="about" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">About Me</h2>
        <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
          I’m a passionate Full Stack Developer specializing in the MERN stack.
          I love solving real-world problems through clean, efficient code and building
          applications that provide a seamless user experience. With a strong interest
          in both frontend and backend development, I focus on building scalable,
          high-performance web applications with modern technologies.
        </p>
      </section>

      {/* Experience */}
      <section id="experience" className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Experience</h2>
        <div className="max-w-3xl mx-auto text-left">
          <div className="bg-gray-800 p-6 rounded-lg shadow-md mb-6">
            <h3 className="text-xl font-semibold mb-2">
              Research Intern — IIT Jammu
            </h3>
            <p className="text-gray-300 text-sm mb-3">May 2025 – July 2025</p>
            <ul className="list-disc list-inside text-gray-300 space-y-2">
              <li>
                Developed a web-based <span className="font-semibold">Certificate Verification System</span> 
                using Next.js, Node.js, and Express.js.
              </li>
              <li>
                Designed an interactive frontend with React Hooks and Tailwind CSS 
                for seamless multi-device usability.
              </li>
              <li>
                Integrated RESTful APIs for real-time certificate validation and 
                deployed the application on Vercel for global access.
              </li>
              <li>
                Optimized backend performance and component reusability for faster load times.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Technical Skills</h2>
        <div className="flex flex-wrap justify-center gap-4">
          {[
            "HTML", "CSS", "JavaScript", "React.js", "Next.js", "Node.js", "Express.js",
            "MongoDB", "REST APIs", "Tailwind CSS", "Git & GitHub", "Python (for DSA)"
          ].map((skill) => (
            <span
              key={skill}
              className="bg-gray-200 px-4 py-2 rounded-lg text-lg font-medium text-gray-700 hover:bg-blue-500 hover:text-white transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Projects</h2>
        <div className="grid md:grid-cols-2 gap-6 px-6 max-w-5xl mx-auto">
          {[
            {
              name: "Certificate Verification System",
              desc: "Developed a web-based platform to verify digital certificates using unique codes or participant names. Built with Next.js, Node.js, and Tailwind CSS, featuring responsive UI, RESTful APIs, and deployment on Vercel.",
            },
            {
              name: "Portfolio Website",
              desc: "Personal portfolio built using Next.js, Tailwind CSS, and Framer Motion to showcase my technical skills, achievements, and internship experience.",
            },
          ].map((project) => (
            <div
              key={project.name}
              className="p-6 bg-gray-800 rounded-lg shadow-md hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold mb-2">{project.name}</h3>
              <p className="text-gray-300">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section id="certifications" className="py-20 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Certifications</h2>
        <div className="max-w-3xl mx-auto text-left">
          <ul className="list-disc list-inside text-lg text-gray-700 space-y-3">
            <li>
              <span className="font-semibold">Data Structures and Algorithms in Python</span> — Coding Ninjas
            </li>
            <li>
              <span className="font-semibold">Full Stack Web Development Bootcamp</span> — Udemy
            </li>
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 bg-gray-900 text-white text-center">
        <h2 className="text-3xl font-bold mb-6 text-blue-400">Contact</h2>
        <p className="text-lg">
          📧 Email:{" "}
          <span className="font-medium">anupallihemakrishna@gmail.com</span>
        </p>
        <p className="text-lg mt-2">
          📞 Phone: <span className="font-medium">+91 6304806885</span>
        </p>
        <p className="text-lg mt-4">
          🔗 LinkedIn:{" "}
          <a
            href="https://www.linkedin.com/in/hemakrishnaanuppalli"
            target="_blank"
            className="text-blue-400 underline hover:text-blue-300"
          >
            linkedin.com/in/hemakrishnaanuppalli
          </a>
        </p>
      </section>
    </main>
  );
}
