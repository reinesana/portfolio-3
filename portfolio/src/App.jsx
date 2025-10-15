import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import SidePic from "./assets/microsoft-side.svg"; // import your image
import "./App.css";

function App() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <Projects />

        {/* Inline transition image with hover background blur */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            borderRadius: "12px",
            overflow: "hidden",
            transition: "background 0.4s ease, backdrop-filter 0.4s ease",
          }}
          data-aos="fade-up"
          onMouseOver={(e) => {
            const wrapper = e.currentTarget;
          }}
          onMouseOut={(e) => {
            const wrapper = e.currentTarget;
            wrapper.style.background = "transparent";
            wrapper.style.backdropFilter = "none";
          }}
        >
          <img
            src={SidePic}
            alt="Transition"
            style={{
              maxWidth: "25%",
              height: "auto",
              transform: "scale(0.7)",
              opacity: 0.9,
            }}
          />
        </div>

        <Experience />
        <Contact />
      </main>
    </>
  );
}

export default App;
