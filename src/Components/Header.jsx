import React, { useEffect } from "react";
import imgLogo from "../assets/images/logo_bg2.png";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { RiFileList2Fill } from "react-icons/ri";
import { CgInsights } from "react-icons/cg";
import { GiKaleidoscopePearls } from "react-icons/gi";
import { PiPhoneDisconnectThin } from "react-icons/pi";
import { MdMenu } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";
import { Link } from "react-router-dom";
import {
  initializeNavToggle,
  initializeNavStyleChange,
} from "../assets/JS/script.js";

const Header = () => {
  const navItems = ["Our Work", "Insights", "Team", "Contact Us"];
  const navIcons = [
    <RiFileList2Fill />,
    <CgInsights />,
    <GiKaleidoscopePearls />,
    <PiPhoneDisconnectThin />,
  ];
  const navLinks = ["OurWork", "Insights", "Team", "Contact"];

  useGSAP(() => {
    const tlLogo = gsap.timeline();
    tlLogo.from(".imgLogo", {
      x: -100,
      opacity: 0,
      stagger: 0.2,
      scrub: 2,
      ease: "bounce.out",
    });
    tlLogo.from(".logoLetter", {
      y: -20,
      opacity: 0,
      stagger: 0.2,
      scrub: 2,
      ease: "bounce.out",
    });

    // Use GSAP only on larger screens (>= 641px)
    if (window.matchMedia("(min-width: 641px)").matches) {
      gsap.from(".navitems a", {
        y: -100,
        opacity: 0,
        stagger: 0.1,
        scrub: 2,
        ease: "circ.out",
      });
    }
  });

  // Navtoggler
  useEffect(() => {
    initializeNavToggle();
    initializeNavStyleChange();
  }, []);

  return (
    <nav>
      <Link to={`/`}>
        <div className="logo">
          <a href="/" className="imgLogo">
            <img src={imgLogo} alt="" />
          </a>
          {["r", "i", "d", "c", "e", "n", "t"].map((item, index) => (
            <a key={index} href="/" className="logoLetter">
              {item}
            </a>
          ))}
        </div>
      </Link>

      <div className="navitems">
        {navItems.map((item, index) => (
          <Link
            key={index}
            to={`/${navLinks[index]}`}
            className={`navitem ${index === 3 && "contactItem"}`}
          >
            <span className="navIcon">{navIcons[index]}</span>
            {item}
          </Link>
        ))}
      </div>
      <div className="navToggle">
        <span className="open">
          <MdMenu />
        </span>
        <span className="close">
          <RxCross2 />
        </span>
      </div>
    </nav>
  );
};

export default Header;
