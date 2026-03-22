import React from "react";
import { Link } from "react-router-dom";
import { FaGlobe, FaDatabase, FaHtml5 } from "react-icons/fa";
import { BsFileEarmarkSpreadsheetFill } from "react-icons/bs";
import { LuFileSpreadsheet } from "react-icons/lu";
import { SiMongodb } from "react-icons/si";

const Services = () => {
  return (
    <>
      <div className="services">
        <h1 className="heading">Exclusive Services</h1>
        <p>
          Offering exclusive, tailored solutions in lead generation and web
          development to drive growth and innovation for your business.
        </p>
        <div className="services_tabs">
          <div className="service_box">
            <div className="icons">
              <span>
                <FaHtml5 />
              </span>
            </div>
            <h3>Front-end Development</h3>
            <p>
              At Gridcent, we build responsive and visually stunning web
              applications using HTML, CSS, Bootstrap, Tailwind, React, and
              Vite. Our team ensures fast, dynamic, and user-friendly front-end
              experiences.
            </p>
          </div>
          <div className="service_box">
            <div className="icons">
              <span>
                <SiMongodb />
              </span>
            </div>
            <h3>Backend Development</h3>
            <p>
              We specialize in creating secure and scalable back-end systems
              with Node.js, Express, MongoDB, and Laravel. Gridcent ensures your
              application runs seamlessly, handling complex functionalities with
              ease.
            </p>
          </div>
          <div className="service_box">
            <div className="icons">
              <span>
                <LuFileSpreadsheet />
              </span>
            </div>
            <h3>Contact List Building</h3>
            <p>
              Our team leverages powerful tools like Apollo and Sales Navigator
              to build accurate, high-quality contact lists, ensuring reliable
              and valuable leads for your business growth.
            </p>
          </div>
          <div className="service_box">
            <div className="icons">
              <span>
                <BsFileEarmarkSpreadsheetFill />
              </span>
            </div>
            <h3>Data Entry</h3>
            <p>
              We provide meticulous data entry services, ensuring complete
              accuracy and perfection. At Gridcent, we prioritize data integrity
              to support your business operations efficiently.
            </p>
          </div>
          <div className="service_box">
            <div className="icons">
              <span>
                <FaDatabase />
              </span>
            </div>
            <h3>Data Extraction</h3>
            <p>
              Using Python automation, we perform web scraping to extract
              valuable data from websites. Gridcent delivers precise and
              reliable data extraction solutions tailored to your needs.
            </p>
          </div>
          <div className="service_box">
            <div className="icons">
              <span>
                <FaGlobe />
              </span>
            </div>
            <h3>Internet Research</h3>
            <p>
              Our experts use advanced research techniques, including Google
              operators and Google Maps, to gather the most relevant and
              up-to-date information, delivering top-notch research results for
              your business.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Services;
