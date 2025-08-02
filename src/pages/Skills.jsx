import React from "react";

const skills = [
  { name: "Python", type: "Electric" },
  { name: "Java", type: "Fire" },
  { name: "C Programming", type: "Steel" },
  { name: "HTML", type: "Fairy" },
  { name: "CSS", type: "Water" },
  { name: "JavaScript", type: "Psychic" },
  { name: "SQL", type: "Ground" },
  { name: "GitHub", type: "Dark" },
  { name: "IoT", type: "Electric" },
  { name: "Problem Solving", type: "Fighting" },
  { name: "Teamwork", type: "Normal" },
];

const typeColors = {
  Electric: "#F7D02C",
  Fire: "#EE8130",
  Steel: "#B7B7CE",
  Fairy: "#D685AD",
  Water: "#6390F0",
  Psychic: "#F95587",
  Ground: "#E2BF65",
  Dark: "#705746",
  Fighting: "#C22E28",
  Normal: "#A8A77A",
};

const Skills = () => {
  return (
    <section className="min-h-screen bg-darkbg text-white py-10 px-4 flex flex-col items-center">
      <h2 className="text-4xl font-bold text-pokeyellow mb-8">🧠 My Skilldex</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-5xl">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="rounded-xl shadow-lg p-4 text-center transform transition hover:scale-105"
            style={{
              backgroundColor: typeColors[skill.type] || "#3B4CCA",
              color: "#0e0e1b",
            }}
          >
            <h3 className="text-xl font-bold">{skill.name}</h3>
            <p className="text-sm mt-2">Type: {skill.type}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
