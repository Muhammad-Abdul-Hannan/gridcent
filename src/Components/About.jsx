import React from "react";
import about_img from "../assets/images/about.png";

const About = () => {
  return (
    <div className="about">
      <div className="content">
        <div className="text">
          <p>
            At{" "}
            <span style={{ color: "cyan", fontFamily: "FoundersGrotesk" }}>
              Gridcent
            </span>
            , we believe in the power of innovation to drive success. Our name
            reflects our mission:{" "}
            <span style={{ color: "cyan", fontFamily: "FoundersGrotesk" }}>
              'Grids of Innovation, Cents of Success.'
            </span>{" "}
            We bring together structured, parallel processes ('Grids') and a
            focus on maximizing value ('Cents'). <br /> Whether it's through
            cutting-edge{" "}
            <span style={{ fontStyle: "italic" }}>
              web development, precise data scraping, or targeted lead
              generation
            </span>
            , our global approach ensures that every project we undertake
            contributes to your{" "}
            <span style={{ color: "cyan", fontFamily: "FoundersGrotesk" }}>
              success
            </span>
            . <br /> <br /> With{" "}
            <span style={{ color: "cyan", fontFamily: "FoundersGrotesk" }}>
              Gridcent
            </span>
            , you're not just investing in a service—you're investing in a
            partnership that transforms ideas into profitable outcomes.
          </p>
        </div>
        <div className="about_img">
          <img src={about_img} alt="" />
        </div>
      </div>
    </div>
  );
};

export default About;
