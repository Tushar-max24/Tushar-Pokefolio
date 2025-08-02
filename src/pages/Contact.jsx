import React from "react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-darkbg text-white py-10 px-6 flex flex-col items-center justify-center">
      <h2 className="text-4xl font-bold text-pokeyellow mb-6">📮 Pokémon Center – Contact Me</h2>

      <p className="mb-4 text-center max-w-xl">
        Got a bug to catch, a question to ask, or just wanna trade tech ideas?
        Drop me a message and I’ll respond faster than Pikachu’s Thunderbolt! ⚡
      </p>

      <form
        action="https://formspree.io/f/mzzvzzla" // Replace with your Formspree ID
        method="POST"
        className="bg-white text-darkbg rounded-xl shadow-lg p-6 w-full max-w-lg space-y-4"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pokeyellow"
        />
        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pokeyellow"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          rows="5"
          required
          className="w-full p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-pokeyellow"
        />
        <button
          type="submit"
          className="w-full bg-pokeyellow text-darkbg font-bold py-2 px-4 rounded hover:scale-105 transition"
        >
          Send PokéMail
        </button>
      </form>

      <img src="/assets/nurse-joy.png" alt="Nurse Joy" className="w-40 mt-8 animate-pulse" />
    </section>
  );
};

export default Contact;
