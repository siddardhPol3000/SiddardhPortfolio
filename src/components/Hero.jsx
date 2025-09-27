import React from "react";
import { ReactTyped } from "react-typed";
import "../Styles/Hero.css";
import profile from "../assets/profile.jpg"; // relative path

function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Hello, I'm Siddardh <br />
          <ReactTyped
            strings={[
              "A Passionate Backend Developer.",
              "Scalability-First Mindset",
              "Problem Solver.",
            ]}
            typeSpeed={60}
            backSpeed={40}
            loop
          />
        </h1>
        <p className="hero-subtitle">
          I specialize in building scalable backend systems, designing efficient APIs, 
          and creating applications that make an impact. Always exploring new technologies 
          to grow and improve.
        </p>
        <div className="hero-buttons">
          <button className="btn primary">View Projects</button>
          <button
            className="btn secondary"
            onClick={() =>
              window.open(
                "https://drive.google.com/file/d/1Nlezo3WXzvVu6kDKwEDOK3-2DsJTaTKu/view?usp=sharing",
                "_blank",
                "noopener,noreferrer"
              )
            }
          >
            Resume
          </button>
        </div>
      </div>

      {/* === Profile Image Section === */}
      <div className="hero-image">
        <img
          src={profile} // replace with your photo url
          alt="Siddardh"
          className="profile-photo"
        />
      </div>
    </section>
  );
}

export default Hero;