import React, { useEffect, useRef, useState } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import {
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaGithub,
  FaLinkedin,
  teamImgCEO,
  teamImgChairman,
  teamImgCOO,
} from "../assets/importing.js";
import ProfileImage from "../Components/ProfileImage.jsx";

// Keep static data outside component
const teamDetails = {
  CEO: {
    name: "Muhammad Abdul Hannan",
    title: "Chief Executive Officer",
    tagLine: "Uniting the grid, maximizing each cent's potential.",
    bio: "As CEO of Gridcent, I bring over four years of expertise in business development, with a focus on Python and web development. Leading a dedicated and hardworking team, I take pride in our ability to provide innovative solutions to clients across the globe. With an MCS from KFC, I combine technical knowledge with strategic leadership to drive the company's growth. It's a privilege to oversee our global projects, ensuring that we consistently deliver tailored, high-quality services that meet the diverse needs of our international clients while upholding the highest standards of excellence.",
    facebook: "https://www.facebook.com/muhammad.abdulhannan.7927/",
    twitter: "https://twitter.com/MAHDeveloper",
    youtube: "https://www.youtube.com/@earnwithhannan",
    github: "https://github.com/Muhammad-Abdul-Hannan",
    linkedin: "https://www.linkedin.com/in/muhammad-abdul-hannan-40bb5b1b3/",
    profile_pic: teamImgCEO,
  },
  Chairman: {
    name: "Muhammad Abdul Rehman",
    title: "Founder & Visionary",
    tagLine: "Empowering Vision with Expertise",
    bio: "As the Founder of Gridcent, I am passionate about transforming client visions into reality through expert freelancing solutions. I am dedicated to curating a team of highly skilled professionals and fostering a collaborative environment that prioritizes innovation, efficiency, and excellence. With a keen focus on client satisfaction and a commitment to upholding the highest standards of service, I am driven by the challenge of exceeding expectations and achieving remarkable outcomes for our clients. At Gridcent, my goal is to bridge gaps and create value through reliable, creative, and customized freelancing solutions.",
    facebook: "https://www.facebook.com/muhammad.abdurrehman.9809",
    twitter: "",
    youtube: "",
    github: "",
    linkedin: "",
    profile_pic: teamImgChairman,
  },
  COO: {
    name: "Muhammad Abdul Manan",
    title: "Chief Operating Officer",
    tagLine: "Optimizing Operations, Driving Excellence",
    bio: "As COO of Gridcent, I oversee operational efficiency and drive strategic initiatives. My role involves streamlining processes, managing daily operations, and leading cross-functional teams to ensure smooth project execution. I focus on maintaining high standards of service and client satisfaction, utilizing industry insights to foster a collaborative work environment. My aim is to enhance performance and support Gridcent’s growth through effective management and strategic planning.",
    facebook: "https://www.facebook.com/muhammad.abdulmanan.710",
    twitter: "",
    youtube: "",
    github: "",
    linkedin: "",
    profile_pic: teamImgCOO,
  },
};

const Team = () => {
  const scrollRef = useRef(null);
  const [member, setMember] = useState("CEO");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      getDirection: true,
    });

    window.scrollTo(0, 0);

    return () => {
      if (locomotiveScroll) locomotiveScroll.destroy();
    };
  }, []);

  // Optional preload for smoother switching
  useEffect(() => {
    Object.values(teamDetails).forEach((person) => {
      const img = new Image();
      img.src = person.profile_pic;
    });
  }, []);

  const handleClick = (role) => {
    if (role === member) return;

    setIsVisible(false);

    setTimeout(() => {
      setMember(role);
      setIsVisible(true);
    }, 250);
  };

  const currentMember = teamDetails[member];

  return (
    <div className="team" data-scroll-container ref={scrollRef}>
      <div
        className={`member_profile main-content ${
          isVisible ? "fade-in" : "fade-out"
        }`}
      >
        <div className="sidebar">
          <div className="profilepic">
            <ProfileImage
              src={currentMember.profile_pic}
              alt={currentMember.name}
              className="team-profile-image"
            />
            <h3>{currentMember.name}</h3>
            <h4>{currentMember.title}</h4>
          </div>

          <div className="tagline">
            <p>{currentMember.tagLine}</p>
          </div>
        </div>

        <div className="desc_section">
          <div className="block bio">
            <h3>Bio</h3>
            <p>{currentMember.bio}</p>
          </div>

          <div className="block social_icons">
            {currentMember.linkedin && (
              <a
                href={currentMember.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label={`${currentMember.name} LinkedIn`}
                style={{ color: "#0E76A8" }}
              >
                <FaLinkedin />
              </a>
            )}

            {currentMember.facebook && (
              <a
                href={currentMember.facebook}
                target="_blank"
                rel="noreferrer"
                aria-label={`${currentMember.name} Facebook`}
                style={{ color: "#0866FF" }}
              >
                <FaFacebook className="icon" />
              </a>
            )}

            {currentMember.twitter && (
              <a
                href={currentMember.twitter}
                target="_blank"
                rel="noreferrer"
                aria-label={`${currentMember.name} Twitter`}
                style={{ color: "#33CCFF" }}
              >
                <FaTwitter />
              </a>
            )}

            {currentMember.youtube && (
              <a
                href={currentMember.youtube}
                target="_blank"
                rel="noreferrer"
                aria-label={`${currentMember.name} YouTube`}
                style={{ color: "#F83117" }}
              >
                <FaYoutube />
              </a>
            )}

            {currentMember.github && (
              <a
                href={currentMember.github}
                target="_blank"
                rel="noreferrer"
                aria-label={`${currentMember.name} GitHub`}
                style={{ color: "#000000" }}
              >
                <FaGithub />
              </a>
            )}
          </div>
        </div>
      </div>

      <div className="options">
        <button
          type="button"
          onClick={() => handleClick("CEO")}
          className={member === "CEO" ? "active" : ""}
        >
          CEO
        </button>

        <button
          type="button"
          onClick={() => handleClick("Chairman")}
          className={member === "Chairman" ? "active" : ""}
        >
          Chairman
        </button>

        <button
          type="button"
          onClick={() => handleClick("COO")}
          className={member === "COO" ? "active" : ""}
        >
          COO
        </button>
      </div>
    </div>
  );
};

export default Team;