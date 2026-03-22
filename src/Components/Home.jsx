import React from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Home = () => {
  useGSAP(() => {
    gsap.from(".home .right .box", {
      y: -100,
      opacity: 0,
      scrub: 2,
      duration: 1.5,
      stagger: -0.5,
      yoyo: true,
      ease: "bounce.out",
    });
  });

  return (
    <div className="home">
      <div className="left">
        <div className="textstructure">
          {["Grids of", "Innovation", "Cents of Success"].map((item, index) => (
            <div key={index} className="masker">
              <div className="masker_inner">
                {index === 1 && (
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "8vw" }}
                    transition={{
                      ease: [0.76, 0, 0.24, 1],
                      delay: 0.4,
                      duration: 1.5,
                    }}
                    className="motion_div"
                  ></motion.div>
                )}
                <h1 className="text">
                  {item.split(" ").map((word, wordIndex) => {
                    // Wrap specific words in a span to style different. But I've not used diff style.
                    if (["of"].includes(word)) {
                      return (
                        <span key={wordIndex} className="highlight">
                          {word}{" "}
                        </span>
                      );
                    }
                    if (["Innovation"].includes(word)) {
                      return (
                        <span key={wordIndex} className="selected">
                          {word}{" "}
                        </span>
                      );
                    }
                    return word + " ";
                  })}
                </h1>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="right">
        <div className="content">
          <div className="box third">
            <span>value</span>
          </div>
          <div className="box five">
            <span>a</span>
          </div>
          <div className="box second">
            <span>has</span>
          </div>
          <div className="box first">
            <span>Cent</span>
          </div>
          <div className="box four">
            <span>Every</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
