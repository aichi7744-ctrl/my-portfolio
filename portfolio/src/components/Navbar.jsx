import React from "react";

const Navbar = ({ activeTab, setActiveTab }) => {
  const links = ["About", "Resume", "Projects", "Contact"];

  return (
    <nav className="flex justify-center sm:justify-end mb-6 px-2">
      <div className="flex flex-wrap justify-center sm:justify-end gap-2 sm:gap-4 p-2 sm:p-3 border-2 border-gray-600 rounded-2xl bg-[#1a1a1d] shadow-md max-w-full">
        {links.map((link) => (
          <button
            key={link}
            onClick={() => setActiveTab(link)}
            className={`
              relative px-2 sm:px-3 py-2 text-sm sm:text-base transition-all duration-300 transform
              ${
                activeTab === link
                  ? "text-yellow-400 font-semibold scale-110"
                  : "text-gray-400 hover:text-yellow-400 hover:scale-110"
              }
            `}
          >
            {link}
            {/* Active underline */}
            <span
              className={`absolute left-0 -bottom-1 w-full h-0.5 bg-yellow-400 transition-all duration-300 ${
                activeTab === link ? "scale-x-100" : "scale-x-0"
              } origin-left`}
            ></span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
