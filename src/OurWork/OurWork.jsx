import React, { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import { FiExternalLink } from "react-icons/fi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { OUR_WORK_SECTIONS, LINK_ICON_STYLE } from "../services/ourWorkConstants";
import { setupSectionScroll } from "../services/ourWorkHelpers";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const OurWork = () => {
  const containerRef = useRef(null);

  const scrollRef = useRef(null);

  useEffect(() => {
    const locomotiveScroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true,
      getDirection: true,
    });
    window.scrollTo(0, 0); // Reset scroll position on page load
    return () => {
      if (locomotiveScroll) locomotiveScroll.destroy();
    };
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 640px)", () => {
        OUR_WORK_SECTIONS.forEach((section) => setupSectionScroll(section.id));
      });
      // useGSAP reverts mm and all triggers on unmount, no manual cleanup needed
    },
    { scope: containerRef }
  );

  const handleImageLoad = () => ScrollTrigger.refresh();

  const renderPhotos = (section) => (
    <div className="right">
      <div className="desktopPhotos">
        {section.images.map((image) => (
          <div className="dphoto" key={image.src}>
            <img src={image.src} alt={image.alt} onLoad={handleImageLoad} />
          </div>
        ))}
        {section.images.length === 0 && (
          <div className="dphoto">
            {/* I'll add image here */}
          </div>
        )}
      </div>
    </div>
  );

  const renderProjects = (section) => (
    <div className="left">
      <div className="desktopContent">
        {section.projects.map((project) => (
          <div className="desktopContentSection" key={project.title}>
            <h3>
              {project.url ? (
                <a href={project.url} target="_blank" rel="noopener noreferrer">
                  {project.title} <FiExternalLink style={LINK_ICON_STYLE} />
                </a>
              ) : (
                project.title
              )}
            </h3>
            <br />
            <p>
              {project.problem}
              <br />
              <br />
              {project.solution}
              <br />
              <br />
              {project.result}
            </p>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="ourwork" ref={containerRef}>
      {OUR_WORK_SECTIONS.map((section) => (
        <div className={`content ${section.id}`} key={section.id}>
          {section.imagesFirst && renderPhotos(section)}
          {renderProjects(section)}
          {!section.imagesFirst && renderPhotos(section)}
        </div>
      ))}
    </div>
  );
};

export default OurWork;