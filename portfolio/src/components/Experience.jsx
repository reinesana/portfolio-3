import React from "react";
import { motion } from "framer-motion";

// 🔹 Company logos and images
import microsoftLogo from "../assets/microsoft-logo.png";
import stemLogo from "../assets/project3.png";

// 🔹 Role / CTA / skills images
import microsoftRoleImg from "../assets/microsoft-picture1.jpeg";
import amazonRoleImg from "../assets/amazon-picture1.png";
import stemRoleImg from "../assets/stem-picture1.png";

import microsoftImage2 from "../assets/microsoft-picture2.jpg";
import amazonImage2 from "../assets/amazon-picture2.png";
import stemImage2 from "../assets/stem-picture2.png";

// 🔹 Unique skills images per section
import microsoftSkills from "../assets/skillsbento.svg";
import amazonSkills from "../assets/amazon-skills.svg";
import stemSkills from "../assets/stem-skills.svg";

// 🔹 Side Icons
import microsoftSide from "../assets/microsoft-side.svg";
import amazonSide from "../assets/aws-rightpicture.png";

// 🔸 Quest Assets
import questBg from "../assets/quest-bg.svg";

const Experience = () => {
  const experiences = [
    {
      company: "Microsoft",
      year: "May – July 2025",
      heroTitle: "Software Engineer Intern",
      heroRole: "Speech AI",
      heroDesc: (
        <>
          Developed an internal <span className="highlight">AI Agent</span> using
          Python and LangGraph, accelerating multilingual model benchmarking by <span className="highlight">99.7%</span> whilst reducing translation and developer costs by <span className="highlight">25k/month</span>.
        </>
      ),
      process:
        "Built internal AI Agent. Automated multilingual benchmarking. Saved $25K/month, achieved 98.7% accuracy. Deployed on Azure (500+ req/min, 99.9% uptime).",
      logo: microsoftLogo,
      roleImg: microsoftRoleImg,
      ctaImg: microsoftImage2,
      skillsImg: microsoftSkills,
      quest: {
        title: <span className="highlight">792x</span>,
        desc: "Increase in Model Iteration",
      },
    },
    {
      company: "Amazon Web Services x SFU Collaboration",
      year: "2024",
      heroTitle: "Student Developer",
      heroRole: "Cloud Infrastructure",
      heroDesc: (
        <>
          Led the development of a distributed latency service deployed across{" "}
          <span className="highlight">30+ regions</span>, enabling enterprise users
          to measure and optimize cross-region latency performance by up to <span className="highlight">85%</span>.
        </>
      ),
      process: "Research → Architect → Deploy → Monitor",
      logo: amazonSide,
      roleImg: amazonRoleImg,
      ctaImg: amazonImage2,
      skillsImg: amazonSkills,
      quest: {
        title: <span className="highlight">30+</span>,
        desc: "Regions Optimized",
      },
    },
    {
      company: "STEM Fellowship",
      year: "2019 – 2023",
      heroTitle: "Head of Big Data & AI",
      heroRole: "STEM Education & AI Advocacy",
      heroDesc: (
        <>
          Led Canada’s largest STEM competition with{" "}
          <span className="highlight">600K+ participants</span>, achieving <span className="highlight">53%</span> minority
          representation in 2020. Spearheaded initiatives to integrate AI and software desgin into curricula.
          curricula.


        </>
      ),
      process: "Plan → Lead → Innovate → Empower",
      logo: stemLogo,
      roleImg: stemRoleImg,
      ctaImg: stemImage2,
      skillsImg: stemSkills,
      quest: {
        title: <span className="highlight">600K+</span>,
        desc: "Participants Reached",
      },
    },
  ];

  return (
    <section id="experience" className="experience-bento-section">
      <div className="section-header">
        <h2 className="section-title">Experience</h2>
      </div>

      {experiences.map((exp, i) => (
        <div key={i} className="experience-group">
          <h3 className="company-header">
            {exp.company} · {exp.year}
          </h3>

          {/* === BENTO GRID PER COMPANY === */}
          <div className="bento-experience-grid">
            {/* === HERO CARD === */}
            <motion.div
              className="bento-card hero-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <div className="hero-content">
                <div className="hero-left">
                  <div className="hero-header">
                    <img
                      src={exp.logo}
                      alt={`${exp.company} logo`}
                      className="hero-logo"
                    />
                    <div>
                      <h3 className="hero-name">{exp.heroTitle}</h3>
                      <p className="hero-role">{exp.heroRole}</p>
                    </div>
                  </div>
                  <p className="hero-desc">{exp.heroDesc}</p>
                </div>
              </div>
            </motion.div>

            {/* === ROLE CARD === */}
            <motion.div className="bento-card role-card image-card">
              <img
                src={exp.roleImg}
                alt={`${exp.company} role visual`}
                className="bento-full-image"
              />
            </motion.div>

            {/* === CTA CARD === */}
            <motion.div className="bento-card cta-card image-card">
              <img
                src={exp.ctaImg}
                alt={`${exp.company} CTA visual`}
                className="bento-full-image"
              />
            </motion.div>

            {/* === TECH CARD === */}
            <motion.div className="bento-card tech-card image-card">
              <img
                src={exp.skillsImg}
                alt={`${exp.company} skills visualization`}
                className="bento-full-image"
              />
            </motion.div>

            {/* === QUEST CARD === */}
            <motion.div
              className="bento-card quest-card image-card"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              {/* Background image layer */}
              <img
                src={questBg}
                alt="Quest background"
                className="bento-full-image quest-bg-image"
              />

              {/* Text content on top */}
              <div className="quest-card-content">
                <h5 className="quest-title">{exp.quest.title}</h5>
                <p className="quest-desc">{exp.quest.desc}</p>
              </div>
            </motion.div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Experience;
