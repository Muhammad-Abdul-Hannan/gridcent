import React, { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import LinkedIn from "../assets/images/LinkedIn.png";
import Apollo from "../assets/images/apollo.png";
import Instagram from "../assets/images/instagram.png";
import Python from "../assets/images/python.png";
import NodeJS from "../assets/images/nodejs.png";
import ReactLogo from "../assets/images/react.png";
import HunterTool from "../assets/images/Insights/tools/hunter.png";
import LushaTool from "../assets/images/Insights/tools/lusha.png";
import SNTool from "../assets/images/Insights/tools/SN.png";
import ApolloTool from "../assets/images/Insights/tools/apollo.png";
import ClearbitTool from "../assets/images/Insights/tools/clearbit.png";
import ZoominfoTool from "../assets/images/Insights/tools/zoominfo.png";
import GsheetTool from "../assets/images/Insights/tools/gsheet.png";
import GmapTool from "../assets/images/Insights/tools/gmap.png";
import EmailhunterTool from "../assets/images/Insights/tools/emailhunter.png";
import VSTool from "../assets/images/Insights/tools/vs.png";
import GithubTool from "../assets/images/Insights/tools/github.png";
import MongoTool from "../assets/images/Insights/tools/mongo.png";
import BootstrapTool from "../assets/images/Insights/tools/bootstrap.png";
import HTMLTool from "../assets/images/Insights/tools/html.png";
import LaravelTool from "../assets/images/Insights/tools/laravel.png";
import VueTool from "../assets/images/Insights/tools/vue.png";
import CanvaTool from "../assets/images/Insights/tools/canva.png";
import Clearya from "../assets/images/Insights/partners/clearya.svg";
import Oakwaynaturals from "../assets/images/Insights/partners/oakwaynaturals.png"
import Coversionratepros from "../assets/images/Insights/partners/coversionratepros.png"
import OptimAsolution from "../assets/images/Insights/partners/optimAsolution.png"
import Echomediaa from "../assets/images/Insights/partners/echomediaa.png"
import Third_bridge from "../assets/images/Insights/partners/third_bridge.png"
import Ponoventures from "../assets/images/Insights/partners/ponoventures.png"
import Paintnite from "../assets/images/Insights/partners/paintnite.webp"
import Sendtowin from "../assets/images/Insights/partners/sendtowin.png"
import Prestigo from "../assets/images/Insights/partners/prestigobusiness.jfif"
import Rapidseedbox from "../assets/images/Insights/partners/rapidseedbox.svg"



import gsap from "gsap";
import { useGSAP } from "@gsap/react";

const Insights = () => {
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

  function initAnimations() {
    if (window.innerWidth > 640) {
      useGSAP(() => {
        gsap.from(".intro .right .container", {
          x: -400,
          duration: 1.3,
          scrub: true,
          rotate: 180,
          opacity: 0,
        });
        gsap.from(".intro .left .heading", {
          x: 400,
          duration: 1.3,
          scrub: true,
          opacity: 0,
        });
      });
    }
  }

  // Initial call
  initAnimations();

  // Call on resize
  window.addEventListener("resize", initAnimations);

  return (
    <>
      <div className="insights">
        <div className="intro">
          <div className="left">
            <h1 className="heading">
              <span>data</span> refined, <br />
              &nbsp;&nbsp; decision <span>defined</span>
            </h1>
          </div>
          <div className="right">
            <div className="container">
              <div class="cube">
                <div class="cube__face cube-face--bottom shadow"></div>
                <div class="cube__face cube-face--left">
                  <img src={LinkedIn} alt="react" />
                </div>
                <div class="cube__face cube-face--front">
                  <img src={Apollo} alt="Adobe XD" />
                </div>
                <div class="cube__face cube-face--back">
                  <img src={Instagram} alt="Java" />
                </div>
                <div class="cube__face cube-face--right">
                  <img src={Python} alt="Sharepoint" />
                </div>
                <div class="cube__face cube-face--top">
                  <img src={ReactLogo} alt="CSharp" />
                </div>
                <div class="cube__face cube-face--bottom">
                  <img src={NodeJS} alt="Node JS" />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="toolstack">
          <div className="icons">
            <img src={SNTool} alt="" title="Sales Navigator" />
            <img src={ApolloTool} alt="" title="Apollo" />
            <img src={ClearbitTool} alt="" title="Clearbit" />
            <img src={ZoominfoTool} alt="" title="Zoominfo" />
            <img src={GsheetTool} alt="" title="Google Sheet" />
            <img src={GmapTool} alt="" title="Google Maps" />
            <img src={EmailhunterTool} alt="" title="Email Hunter" />
            <img src={LushaTool} alt="" title="Lusah" />
            <img src={HunterTool} alt="" title="Hunter" />
            <img src={Python} alt="" title="Python" />
            <img src={VSTool} alt="" title="VS Code" />
            <img src={GithubTool} alt="" title="Github" />
            <img src={ReactLogo} alt="" title="React JS" />
            <img src={NodeJS} alt="" title="Node JS" />
            <img src={MongoTool} alt="" title="Mongo DB" />
            <img src={BootstrapTool} alt="" title="Bootstrap" />
            <img src={HTMLTool} alt="" title="HTML" />
            <img src={LaravelTool} alt="" title="Laravel" />
            <img src={VueTool} alt="" title="Vue" />
            <img src={CanvaTool} alt="" title="Canvas" />
          </div>
          <div className="heading">Our Teck Stack</div>
        </div>
        <div className="counters">
          <div className="descrption">
            <h3>Our Edge</h3>
            <p>
              At GridCent, we believe in delivering top-tier results through
              passion, expertise, and an unwavering commitment to excellence.
              With over <span>600 successful projects</span> and{" "}
              <span>420+ satisfied clients</span>, our team has consistently
              surpassed expectations. Whether it's through{" "}
              <span>350+ stellar reviews</span>,{" "}
              <span>10,000+ working hours</span>, or a{" "}
              <span>99% success score</span>, our reputation speaks for itself.
              Backed by <span>4+ years of experience</span>, we ensure each
              project is handled with precision, care, and innovation. Choose us
              for tailored solutions that guarantee both immediate results and
              long-term value, making us your trusted partner in success.
            </p>
          </div>
          <div className="boxes">
            <div className="projects box">
              <h4>600+</h4> <span>Projects</span>
            </div>
            <div className="clients box">
              <h4>420+</h4> <span>Clients</span>
            </div>
            <div className="reviews box">
              <h4>350+</h4> <span>Reviews</span>
            </div>
            <div className="hoursworked box">
              <h4>10,000+</h4> <span>Hours</span>
            </div>
            <div className="sucessrate box">
              <h4>99%</h4> <span>Success Score</span>
            </div>
            <div className="yearsofexperience box">
              <h4>4+</h4> <span>Years of Experience</span>
            </div>
          </div>
        </div>
        <div className="partners">
          <h4>
            <span>Proudly</span> Collaborated
          </h4>
          <div className="boxes">
            <div className="box">
              <img src={Clearya} alt="Clearya" />
            </div>
            <div className="box">
              <img src={Oakwaynaturals} alt="" />
            </div>
            <div className="box">
              <img src={Coversionratepros} alt="" />
            </div>
            <div className="box">
              <img src={OptimAsolution} alt="" />
            </div>
            <div className="box">
              <img src={Echomediaa} alt="" />
            </div>
            <div className="box">
              <img src={Third_bridge} alt="" />
            </div>
            <div className="box">
              <img src={Ponoventures} alt="" />
            </div>
            <div className="box">
              <img src={Paintnite} alt="" />
            </div>
            <div className="box">
              <img src={Sendtowin} alt=""/>
            </div>
            <div className="box">
              <img src={Rapidseedbox} alt="" />
            </div>
            <div className="box">
              <img src={Prestigo} alt="" />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Insights;
