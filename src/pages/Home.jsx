import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";

const Home = () => {
  const headingRef = useRef(null);

  useEffect(() => {
    gsap.fromTo(
      headingRef.current,
      { y: -50, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, ease: "bounce" }
    );
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-darkbg text-white flex flex-col items-center justify-center px-4 text-center"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Spinning Pokéball */}
      <motion.img
        src="/assets/pokeball.png"
        alt="Pokéball"
        className="w-20 h-20 mx-auto mb-6"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
      />

      {/* Main Heading */}
      <h1
        ref={headingRef}
        className="text-4xl md:text-6xl font-bold text-pokeyellow"
      >
        Hi, I’m Tushar
      </h1>

      {/* Typewriter Effect */}
      <h2 className="text-2xl md:text-3xl mt-4 font-semibold">
        I'm a{' '}
        <span className="text-yellow-400">
          <Typewriter
            words={['Developer', 'Coder', 'React Master']}
            loop
            cursor
            cursorStyle="_"
            typeSpeed={70}
            deleteSpeed={50}
            delaySpeed={1000}
          />
        </span>
      </h2>

      {/* Subheading */}
      <p className="mt-4 max-w-xl text-lg">
        A passionate Web Developer & Pokémon Master on a mission to evolve into a top-tier tech hero!
      </p>

      {/* Pikachu GIF */}
      <img
        src="/assets/pikachu-wave.gif"
        alt="pikachu waving"
        className="w-40 mt-8 animate-bounce"
      />
    </motion.div>
  );
};

export default Home;
