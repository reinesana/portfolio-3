import React, { useEffect } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  animate,
} from "framer-motion";
import HeroIcon from "../assets/me_image.svg"; // your rectangular / Figma-style image
import mapTexture from "../assets/map.svg";
import StarIcon from "../assets/star.svg";

const COLORS = ["#000000ff"];

const Hero = () => {
  const color = useMotionValue(COLORS[0]);

  const backgroundImage = useMotionTemplate`
    radial-gradient(130% 130% at 130% 0%, #0a0109ff 0%, ${color})
  `;

  useEffect(() => {
    animate(color, COLORS, {
      ease: "easeInOut",
      duration: 12,
      repeat: Infinity,
      repeatType: "mirror",
    });
  }, []);

  return (
    <motion.section id="hero" style={{ backgroundImage }} className="hero-aurora">
      {/* MAP BACKDROP */}
      <div className="map-overlay" style={{ backgroundImage: `url(${mapTexture})` }} />

      {/* FLOATING LIGHTS */}
      <div className="hero-light pink" />
      <div className="hero-light orange" />

      <div className="hero-container">
        {/* LEFT SIDE TEXT */}
        <motion.div
          className="hero-left clean-intro"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <img src={StarIcon} alt="Sparkle icon" className="sparkle-img" />

          <h1 className="intro-name">
            <span className="highlight-white">Shana Nursoo</span>
          </h1>

          <h3 className="intro-role">Software Engineer · Data Scientist</h3>

          <p className="intro-desc">
            Hey there! I am a student at <span className="white-strong">Simon Fraser Univeristy</span> and a <span className="white-strong">2x Microsoft Intern</span> obssesed with {" "}
            <span className="emphasis">AI Agents</span>,{" "}
            <span className="emphasis">distributed systems</span>, and{" "}
            <span className="emphasis">developer</span> platforms 🦄 
          </p>

          <p className="intro-desc">
            I love travelling for <span className="white-strong">hackathons ⭐</span> and creating CS content on <span className="white-strong">Tiktok</span>. I was previously awarded the SFU <span className="white-strong">Undergraduate Women in STEM Award</span>{" "}in 2024 and 2025.
            Currently focused on building <span className="white-strong">agentic systems</span> and <span className="white-strong">developer tools</span>.
          </p>


          <a href="https://www.linkedin.com/in/shana-nursoo-363826189/" className="hire-link">
            Connect with me ↗
          </a>
        </motion.div>

        {/* RIGHT SIDE IMAGE (rectangular version) */}
        <motion.div
          className="hero-right flat-image"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
        >
          <img src={HeroIcon} alt="Shana Nursoo" className="hero-image-flat" />
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Hero;
