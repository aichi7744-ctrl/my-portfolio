import React from "react";

const Resume = () => {
  return (
    <section className="text-gray-300 space-y-10">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-white">Resume</h1>
        <a
          href="/resume/Tarun-CV-035.pdf"
          download
          className="bg-yellow-400 text-black px-5 py-2 rounded-xl text-sm font-semibold
                     hover:bg-yellow-300 transition-all duration-300 shadow-md"
        >
          Download PDF
        </a>
      </div>

      {/* Education Card */}
      <div className="bg-[#1f1f23] border border-gray-700 rounded-2xl p-6
                      hover:border-yellow-400 transition-all duration-300">
        <h2 className="text-xl font-semibold text-white mb-6">Education</h2>

        <div className="relative border-l border-gray-600 pl-6 space-y-8">
          {/* MCA */}
          <div className="relative">
            <span className="absolute-left-[10px] top-1 w-4 h-4 bg-yellow-400 rounded-full"></span>
            <h3 className="font-semibold text-gray-200">
              Master of Computer Applications (MCA)
            </h3>
            <p className="text-sm text-gray-400">
              SGT University · 2024 – 2026
            </p>
          </div>

          {/* BCA */}
          <div className="relative">
            <span className="absolute-left-[10px] top-1 w-4 h-4 bg-yellow-400 rounded-full"></span>
            <h3 className="font-semibold text-gray-200">
              Bachelor of Computer Applications (BCA)
            </h3>
            <p className="text-sm text-gray-400">
              Fairfield Institute of Technology, G.G.S.I.P.U · 2021 – 2024
            </p>
          </div>
        </div>
      </div>

      {/* Experience Card */}
      <div className="bg-[#1f1f23] border border-gray-700 rounded-2xl p-6
                      hover:border-yellow-400 transition-all duration-300">
        <h2 className="text-xl font-semibold text-white mb-4">Experience</h2>

        <div className="space-y-2">
          <h3 className="font-semibold text-gray-200">
            MERN Stack Developer Intern
          </h3>
          <p className="text-sm text-gray-400">
            Self-Driven Projects & Continuous Learning
          </p>
          <p className="text-sm text-gray-400 leading-relaxed">
            Built full-stack web applications using MongoDB, Express.js, React.js,
            and Node.js. Focused on REST APIs, authentication, responsive UI, and
            performance optimization.
          </p>
        </div>
      </div>

      {/* Skills Card */}
      <div className="bg-[#1f1f23] border border-gray-700 rounded-2xl p-6
                      hover:border-yellow-400 transition-all duration-300">
        <h2 className="text-xl font-semibold text-white mb-4">Skills</h2>

        <div className="flex flex-wrap gap-3">
          {[
            "React.js",
            "Node.js",
            "Express.js",
            "MongoDB",
            "TailwindCSS",
            "JavaScript",
          ].map((skill) => (
            <span
              key={skill}
              className="px-4 py-1 rounded-full text-sm border border-gray-600
                         text-gray-300 hover:bg-yellow-400 hover:text-black
                         hover:border-yellow-400 transition-all duration-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Resume;
