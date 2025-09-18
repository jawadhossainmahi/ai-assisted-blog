"use client";

import Image from "next/image";

export default function About() {
  return (
    <main className="bg-gray-50 dark:bg-gray-900 transition-colors duration-700 min-h-screen">
      
     

      {/* Programming Topics Section */}
      <section id="topics" className="py-16 px-4 max-w-6xl mx-auto">
        <h2 className="text-4xl font-extrabold mb-8 text-center text-gray-900 dark:text-gray-100">
          Programming Topics
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "React & Next.js",
              description: "Modern frontend frameworks to build fast, scalable apps.",
              color: "bg-blue-100 dark:bg-blue-900",
            },
            {
              title: "Tailwind CSS",
              description: "Utility-first CSS framework for beautiful, responsive UIs.",
              color: "bg-purple-100 dark:bg-purple-900",
            },
            {
              title: "JavaScript & TypeScript",
              description: "From fundamentals to advanced concepts for web development.",
              color: "bg-yellow-100 dark:bg-yellow-900",
            },
          ].map((topic) => (
            <div
              key={topic.title}
              className={`rounded-xl shadow-lg p-6 flex flex-col justify-between transition hover:scale-105 ${topic.color}`}
            >
              <h3 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
                {topic.title}
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{topic.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About / Description Card */}
      <section className="py-16 px-4 flex justify-center">
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-10 max-w-3xl w-full text-center transition-colors duration-700">
          <h2 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
            About JawadBlog
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            JawadBlog is dedicated to helping developers improve their skills, stay updated with modern web technologies,
            and access ready-to-use code snippets and tutorials. Whether you are a beginner or an experienced developer,
            you’ll find valuable resources here.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#"
              className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700 transition"
            >
              Learn More
            </a>
            <a
              href="#contact"
              className="px-4 py-2 bg-gray-300 dark:bg-gray-700 text-gray-800 dark:text-gray-200 rounded hover:bg-gray-400 dark:hover:bg-gray-600 transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Contact / Call to Action */}
      <section
        id="contact"
        className="py-16 px-4 bg-indigo-50 dark:bg-indigo-900 text-center transition-colors duration-700"
      >
        <h2 className="text-3xl font-extrabold mb-4 text-gray-900 dark:text-white">
          Get in Touch
        </h2>
        <p className="text-gray-700 dark:text-gray-200 mb-6">
          Have questions, suggestions, or want to collaborate? Reach out and let's connect!
        </p>
        <a
          href="mailto:jawadhossainmahi@gmail.com"
          className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Contact Me
        </a>
      </section>
    </main>
  );
}
