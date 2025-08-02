import React from "react";

const About = () => {
  return (
    <section className="min-h-screen bg-darkbg text-white p-6 flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold text-pokeyellow mb-4">🎒 Trainer Bio</h2>

      <p className="text-lg max-w-2xl text-center">
        Hello! I'm <span className="text-pokeyellow font-semibold">Tushar Sharma</span>,
        an aspiring full-stack web developer and IoT enthusiast on a mission to master the tech world like a true Pokémon master!
      </p>

      <div className="mt-6 bg-pokeblue p-6 rounded-xl shadow-lg w-full max-w-xl">
        <h3 className="text-xl font-semibold text-pokeyellow mb-2">🎓 Education</h3>
        <ul className="list-disc list-inside text-white">
          <li><b>B.Tech IT</b> @ Dr. N.G.P Institute of Technology, Coimbatore – 8.13 CGPA (2022–2026)</li>
          <li><b>12th (CBSE)</b> – 79.64%, Swami Vivekanand Govt. Model School (2022)</li>
          <li><b>10th (RBSE)</b> – 69.33%, SSD Memorial Secondary School (2020)</li>
        </ul>
      </div>

      <img src="/assets/ash-trainer.png" alt="Ash Trainer" className="w-40 mt-8" />
    </section>
  );
};

export default About;
