import React from "react";
import { motion } from "framer-motion";

import project1 from "../assets/project1.png";
import project2 from "../assets/digitaltwin.png";
import project3 from "../assets/project3.png";
import holoImage from "../assets/project4.png";
import sightImage from "../assets/project2.png";
import starIcon from "../assets/github-icon.svg";

const projects = [
  {
    id: 1,
    title: "Red Sea",
    subtitle: "AI-powered evacuation route predictor",
    desc: "🏆 Winner at cmd-f Hackathon, 2024",
    img: project1,
    link: "https://github.com/reinesana/Red-Sea",
  },
  {
    id: 2,
    title: "Cognify",
    subtitle: "Cognitive platform for neurodivergent developers",
    desc: "🏆 UC Berkerly AI Hackathon, 2024",
    img: project3,
    link: "https://github.com/",
  },
  {
    id: 3,
    title: "Urbani",
    subtitle: "B2B AI Startup for Urban Regeneration",
    desc: "ProduHacks Hackathon, 2024",
    img: project2,
    link: "https://github.com/gprem09/Urban.I",
  },
  {
    id: 4,
    title: "Holospace",
    subtitle: "Social Platform for 3D Content Creation",
    desc: "3DGS, 2025",
    img: holoImage,
    link: "https://github.com/reinesana/HoloSpace3D",
  },
  {
    id: 5,
    title: "Sight AI",
    subtitle: "Platform for Risk Prediction of Illegal Logging / Slavery in Rainforests",
    desc: "StormHacks, 2024",
    img: sightImage,
    link: "https://devpost.com/software/sight-ai",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="projects-section">
      {/* Header */}
      <div className="projects-header">
        <h2 className="section-title">Featured Projects</h2>
        <p className="projects-description">
          I build cool things to solve real problems — not just for show. 
          I care about shipping projects that do something and have an impact on those who use them.
        </p>
      </div>

      {/* Horizontal scroll section */}
      <div className="projects-scroll">
        <div className="projects-row">
          {projects.map((proj) => (
            <motion.a
              key={proj.id}
              href={proj.link}
              target="_blank"
              rel="noreferrer"
              className="project-card"
              whileHover={{ scale: 1.03 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
            >
              {/* Background */}
              <div className="project-bg">
                <img src={proj.img} alt={`${proj.title} background`} />
              </div>

              {/* GitHub Star Icon */}
              <div className="project-stars">
                <img
                  src={starIcon}
                  alt="Star"
                  style={{
                    width: "19px",
                    height: "19px",
                    marginTop: "5px",
                    opacity: 0.6,
                    objectFit: "contain",
                  }}
                />
                <span>{proj.stars}</span>
              </div>

              {/* Project image */}
              <div className="project-image">
                <img src={proj.img} alt={proj.title} />
              </div>

              {/* Info section */}
              <div className="project-info">
                <h3 className="highlight-white">{proj.title}</h3>
                <p className="project-subtitle text-gradient">{proj.subtitle}</p>
                <p className="project-desc">{proj.desc}</p>
              </div>
            </motion.a>
          ))}
        </div>
      </div>

      {/* Footer link */}
      <div className="projects-footer">
        <a
          href="https://github.com/reinesana"
          target="_blank"
          rel="noreferrer"
          className="hire-link"
        >
          See all projects ↗
        </a>
      </div>
    </section>
  );
};

export default Projects;
