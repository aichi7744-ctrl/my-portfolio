import React from "react";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkedAlt } from "react-icons/fa";

const Sidebar = () => {
  return (
    <aside className="bg-[#1a1a1d] 
                       max-w-[280px] w-11/12 
                       rounded-2xl 
                       flex flex-col items-center 
                       border-2 border-gray-700 
                       p-4 sm:p-6 
                       justify-center 
                       h-auto max-h-[600px] 
                       mx-auto 
                       sm:sticky sm:top-6">
      <img
        src="https://img.freepik.com/premium-photo/3d-illustration-cartoon-character-avatar-profile_1183071-122.jpg"
        alt="Tarun Rawat"
        className="w-20 sm:w-28 h-20 sm:h-28 rounded-full mb-4"
      />

      <h2 className="font-bold text-lg sm:text-xl text-center">Tarun Rawat</h2>
      <p className="text-gray-400 text-xs sm:text-sm text-center">
        Full Stack Developer || MERN
      </p>

      <div className="w-full mt-4 sm:mt-6 text-sm space-y-2 sm:space-y-3 flex flex-col items-center text-center">
        <a
          href="mailto:tarunrawat014@gmail.com"
          className="flex items-center gap-2 hover:text-yellow-500 transition-colors duration-300 break-words text-center"
        >
          <FaEnvelope className="text-lg" />
          tarunrawat014@gmail.com
        </a>

        <a
          href="https://www.google.com/maps/search/?q=28.45048536869262,77.01063581072472"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 hover:text-yellow-500 transition-colors duration-300 break-words text-center"
        >
          <FaMapMarkedAlt className="text-lg" />
          Gurugram, Haryana
        </a>
      </div>

      <div className="flex gap-4 mt-4 sm:mt-6 text-xl text-gray-400">
        <a
          href="https://github.com/aichi7744-ctrl"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-100 transition-colors duration-300"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/mern-novize-tarun"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-gray-100 transition-colors duration-300"
        >
          <FaLinkedin />
        </a>
      </div>
    </aside>
  );
};

export default Sidebar;
