import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import About from "./components/About";
import Resume from "./components/Resume";
import Projects from "./components/Projects";
import Contact from "./components/Contact";

const App = () => {

  const [activeTab, setActiveTab] = useState("About");

  return (
    <div className="flex min-h-screen p-6 gap-6">
      <Sidebar/>
      <main className="flex-1 bg-[#1a1a1d] border border-gray-500 rounded-2xl p-6">
        <Navbar activeTab={activeTab} setActiveTab={setActiveTab}/>

        <div className="">
          {activeTab == "About" && <About/>}
          {activeTab === "Resume" && <Resume />}
          {activeTab === "Projects" && <Projects />}
          {/* {activeTab === "Achievements" && <Achievements />} */}
          {activeTab === "Contact" && <Contact />}
        </div>
      </main>
    </div>
  );
};

export default App;
