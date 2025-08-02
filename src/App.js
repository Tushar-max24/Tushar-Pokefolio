import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import useSound from "use-sound";

// Components
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import NurseJoyModal from "./components/NurseJoyModal"; // ✅ New Help Modal

// Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Resume from "./pages/Resume";

// Sound
import pikaSound from "./assets/pika.mp3";

function App() {
  const [easterEggActive, setEasterEggActive] = useState(false);
  const [showHelp, setShowHelp] = useState(false); // ✅ Help Modal state
  const [play] = useSound(pikaSound);

  const toggleTheme = (newTheme) => {
    setEasterEggActive(newTheme === "rocket");
  };

  useEffect(() => {
    const konamiCode = [
      "ArrowUp", "ArrowUp",
      "ArrowDown", "ArrowDown",
      "ArrowLeft", "ArrowRight",
      "ArrowLeft", "ArrowRight",
      "b", "a"
    ];
    let inputSequence = [];

    const onKeyDown = (e) => {
      inputSequence.push(e.key);
      if (inputSequence.length > 10) inputSequence.shift();

      if (JSON.stringify(inputSequence) === JSON.stringify(konamiCode)) {
        setEasterEggActive(true);
        play();
        alert("🎉 Team Rocket has invaded your portfolio!");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [play]);

  return (
    <Router>
      <div className={`app-container flex min-h-screen ${easterEggActive ? "rocket-mode" : ""}`}>
        {/* 🚀 Rocket Background */}
        {easterEggActive && (
          <img
            src="/assets/teamrocket-bg.gif"
            alt="Rocket Background"
            className="fixed top-0 left-0 w-full h-full object-cover z-0"
            style={{ pointerEvents: "none" }}
          />
        )}

        {/* 👾 Team Rocket Sprite */}
        {easterEggActive && (
          <img
            src="/assets/teamrocket-sprite.png"
            alt="Team Rocket"
            className="fixed bottom-0 right-0 w-40 animate-bounce z-50"
          />
        )}

        {/* 🧭 Sidebar */}
        <Sidebar />

        {/* 🔧 Main content area */}
        <main className="flex-1 relative z-10 p-4 overflow-y-auto">
          <Navbar toggleTheme={toggleTheme} />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
        </main>

        {/* 🧑‍⚕️ Nurse Joy Help Button */}
        <button
          onClick={() => setShowHelp(true)}
          className="fixed bottom-5 left-5 z-50 p-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 shadow-lg"
          title="Need Help?"
        >
          🧑‍⚕️
        </button>

        {/* 🏥 Nurse Joy Modal */}
        {showHelp && <NurseJoyModal isOpen={showHelp} onClose={() => setShowHelp(false)} />}
      </div>
    </Router>
  );
}

export default App;
