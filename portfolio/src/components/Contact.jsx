import { FaLinkedin, FaGithub, FaTwitter } from "react-icons/fa";
import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbwSmGgfDMqNJXsqiOIsmdfhOWYSZ2Od0EpmUn9cYEYM6BmnQBAg0k3SsnUZqPY8_PKx_A/exec",
        {
          method: "POST",
          mode: "no-cors",
          body: JSON.stringify(formData),
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
    
      alert("Message sent! Thankyou");
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Try again!");
    }
  };

  return (
    <section className="max-w-4xl mx-auto p-4 sm:p-6 md:p-8 bg-[#1f2937] rounded-2xl shadow-md mt-6">
      <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-center text-yellow-500">
        Contact Me
      </h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-4 sm:gap-5">
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={formData.name}
          onChange={handleChange}
          required
          className="w-full p-3 sm:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full p-3 sm:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          value={formData.message}
          onChange={handleChange}
          required
          rows="5"
          className="w-full p-3 sm:p-4 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-yellow-400"
        ></textarea>
        <button
          type="submit"
          className="w-full bg-yellow-400 text-white font-bold py-3 sm:py-4 rounded-lg hover:bg-yellow-500 transition text-lg sm:text-xl
          cursor-pointer
          "
           >
          Send Message
        </button>
      </form>

      {/* Social Links */}
      <div className="mt-8 text-center">
        <p className="text-gray-500 text-base sm:text-lg font-medium mb-4">
          Or connect with me on:
        </p>
        <div className="flex flex-wrap justify-center gap-6 text-2xl">
          <a
            href="https://www.linkedin.com/in/mern-novize-tarun"
            className="text-gray-400 hover:text-yellow-500 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin />
          </a>
          <a
            href="https://github.com/aichi7744-ctrl"
            className="text-gray-400 hover:text-yellow-500 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
          </a>
          <a
            href="#"
            className="text-gray-400 hover:text-yellow-500 transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
