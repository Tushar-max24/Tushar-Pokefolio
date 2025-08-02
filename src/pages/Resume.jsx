import React from "react";

const Resume = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-darkbg via-[#23234d] to-[#1a1a2e] text-white py-12 px-4 flex flex-col items-center justify-center">
      <div className="mb-8 text-center">
        <h2 className="text-5xl font-extrabold text-pokeyellow drop-shadow-lg mb-2 flex items-center justify-center gap-2">
          <span role="img" aria-label="certificate">📜</span>
          Trainer Certificate
        </h2>
        <p className="text-lg text-pokeyellow/80 font-semibold mb-2">Tushar Sharma</p>
        <p className="text-base text-white/80 max-w-2xl mx-auto">
          Here’s my official résumé showing my evolution journey as a developer. Download or preview below!
        </p>
      </div>

      {/* Pokémon Card Style Info */}
      <div className="bg-[#23234d] border-4 border-pokeyellow rounded-2xl shadow-xl p-6 mb-8 max-w-lg w-full flex flex-col items-center">
        <img
          src="/assets/ash-trainer.png"
          alt="Trainer"
          className="w-24 h-24 rounded-full border-4 border-pokeyellow mb-4 shadow-md bg-white"
        />
        <h3 className="text-2xl font-bold text-pokeyellow mb-1">Tushar Sharma</h3>
        <p className="text-white/80 text-center mb-2">
          Full Stack Developer | IT Enthusiast | Lifelong Learner
        </p>
        <div className="flex flex-wrap gap-2 justify-center mt-2">
          <span className="bg-pokeyellow text-darkbg px-3 py-1 rounded-full text-xs font-bold">React</span>
          <span className="bg-pokeyellow text-darkbg px-3 py-1 rounded-full text-xs font-bold">Node.js</span>
          <span className="bg-pokeyellow text-darkbg px-3 py-1 rounded-full text-xs font-bold">Tailwind</span>
          <span className="bg-pokeyellow text-darkbg px-3 py-1 rounded-full text-xs font-bold">MongoDB</span>
        </div>
      </div>

   

      {/* Download Button */}
      <a
        href="/assets/Tushar_Sharma_Resume.pdf"
        download="Tushar_Sharma_Resume.pdf"
        className="bg-pokeyellow text-darkbg font-bold px-8 py-3 rounded-full shadow-lg hover:scale-105 hover:bg-yellow-400 transition flex items-center gap-2 text-lg"
      >
        <span role="img" aria-label="download">⬇️</span> Download Resume
      </a>
    </section>
  );
};

export default Resume;
