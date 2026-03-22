import React from "react";
import { FaFacebook } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import { FaLinkedin, FaWhatsapp } from "react-icons/fa";

const SocialIcons = () => {
  return (
    <div class="SideIcons">
      <a class="btn1" id="btn1" style={{ "--color": "#0866FF" }} href="https://www.facebook.com/61565501506026/">
        <div class="btnD1">
          <div class="btnD2">
            <FaFacebook className="icon"/>
          </div>
        </div>
      </a>
      <a class="btn1" id="btn2" style={{ "--color": "#25D366" }} href="https://wa.me/923156141363">
        <div class="btnD1">
          <div class="btnD2">
            <FaWhatsapp  className="icon"/>
          </div>
        </div>
      </a>
      <a class="btn1" id="btn3" style={{ "--color": "#f83117" }} href="https://www.youtube.com/@gridcent">
        <div class="btnD1">
          <div class="btnD2">
            <FaYoutube  className="icon"/>
          </div>
        </div>
      </a>
      {/* <a class="btn1" id="btn4" style={{ "--color": "#000" }} href="#">
        <div class="btnD1">
          <div class="btnD2">
            <FaGithub  className="icon"/>
          </div>
        </div>
      </a> */}
      <a class="btn1" id="btn5" style={{ "--color": "#0e76a8" }} href="https://www.linkedin.com/company/gridcent/">
        <div class="btnD1">
          <div class="btnD2">
            <FaLinkedin  className="icon"/>
          </div>
        </div>
      </a>
    </div>
  );
};

export default SocialIcons;
