import React from "react";
import imgLogo from "../assets/images/logo_bg2.png";
import { Link } from "react-router-dom";
import { MdOutlineMarkEmailRead } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { CiLocationOn } from "react-icons/ci";
import { MdOutlineDone } from "react-icons/md";

const Footer = () => {
  return (
    <>
      <div className="footer">
        <div className="lable">
          <h1>We are just a message away!</h1>
        </div>
        <div className="foot_content">
          <div className="contact_detail">
            <div>
              <h4>
                <a href="mailto:hannanryk121@gmail.com">
                  <MdOutlineMarkEmailRead style={{ color: "cyan", marginRight: "6px" }} />{" "}
                  hannanryk121@gmail.com
                </a>
              </h4>
              <h4>
                <a href="tel:+923156141363">
                  <FaPhoneAlt style={{ color: "cyan", marginRight: "6px" }} /> +92 315 6141363
                </a>
              </h4>
              <h4>
                <address>
                  <CiLocationOn style={{ color: "cyan", marginRight: "6px" }} />
                  Rahim Yar Khan, Pakistan
                </address>
              </h4>
            </div>
          </div>

          <div className="tag_lines">
            <h2>
              We are ready to discuss your project via chat or call, whenever it
              suits you.
            </h2>
            <h3>Feel free to message us if you need:</h3>
            <ul>
              <li>
                <MdOutlineDone className="icon"/>a detailed quote for your project.
              </li>
              <li>
                <MdOutlineDone className="icon"/>
                expert consultation to discuss your project’s potential.
              </li>
              <li>
                <MdOutlineDone className="icon"/>a custom-built contact list for targeted
                outreach.
              </li>
              <li>
                <MdOutlineDone className="icon"/>
                accurate and efficient data entry services for your business.
              </li>
              <li>
                <MdOutlineDone className="icon"/>
                data extraction or web scraping to gather valuable insights.
              </li>
              <li>
                <MdOutlineDone className="icon"/>a tailored web development solution for your
                project.
              </li>
            </ul>
          </div>
        </div>
        <div className="company">
          <Link to={`/`}>
            <div className="logo">
              <a href="/" className="imgLogo">
                <img src={imgLogo} alt="" />
              </a>
              {["r", "i", "d", "c", "e", "n", "t"].map((item, index) => (
                <a key={index} href="/" className="footer_letters">
                  {item}
                </a>
              ))}
            </div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default Footer;
