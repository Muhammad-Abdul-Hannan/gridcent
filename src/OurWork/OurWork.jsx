import React, { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import dataext1 from "../assets/images/portfolio/dataextraction1.png";
import dataext2 from "../assets/images/portfolio/dataextraction2.png";
import dataext3 from "../assets/images/portfolio/dataextraction3.png";
import dataext4 from "../assets/images/portfolio/dataextraction4.png";
import leadgen1 from "../assets/images/portfolio/leadgeneration1.png";
import leadgen2 from "../assets/images/portfolio/leadgeneration2.png";
import leadgen3 from "../assets/images/portfolio/leadgeneration3.png";
import { FiExternalLink } from "react-icons/fi";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const OurWork = () => {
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

  // Gsap code for splitted sections
  useGSAP(() => {
    // Data Extraction Section (First Section)
    const details1 = gsap.utils.toArray(
      ".dataextraction .desktopContentSection:not(:first-child)"
    );
    const photos1 = gsap.utils.toArray(
      ".dataextraction .dphoto:not(:first-child)"
    );
    gsap.set(photos1, { yPercent: 101 });

    let mm1 = gsap.matchMedia();
    mm1.add("(min-width: 640px)", () => {
      ScrollTrigger.create({
        trigger: ".ourwork .dataextraction",
        start: "top 8%",
        end: "bottom bottom",
        pin: ".ourwork .dataextraction .right",
      });

      details1.forEach((detail1, index) => {
        let headline1 = detail1.querySelector(".ourwork .dataextraction h3");
        let animation1 = gsap.timeline().to(photos1[index], { yPercent: 0 });

        ScrollTrigger.create({
          trigger: headline1,
          start: "top 80%",
          end: "top 50%",
          animation: animation1,
          scrub: true,
          markers: false,
        });
      });
    });

    // Lead Generation Section (Second Section)
    const details2 = gsap.utils.toArray(
      ".leadgeneration .desktopContentSection:not(:first-child)"
    );
    const photos2 = gsap.utils.toArray(
      ".leadgeneration .dphoto:not(:first-child)"
    );
    gsap.set(photos2, { yPercent: 101 });

    let mm2 = gsap.matchMedia();
    mm2.add("(min-width: 640px)", () => {
      ScrollTrigger.create({
        trigger: ".ourwork .leadgeneration",
        start: "top 8%",
        end: "bottom bottom",
        pin: ".ourwork .leadgeneration .right", // Pin the left side this time
      });

      details2.forEach((detail2, index) => {
        let headline2 = detail2.querySelector(".ourwork .leadgeneration h3");
        let animation2 = gsap.timeline().to(photos2[index], { yPercent: 0 });

        ScrollTrigger.create({
          trigger: headline2,
          start: "top 80%",
          end: "top 50%",
          animation: animation2,
          scrub: true,
          markers: false,
        });
      });
    });

    // Cleanup on unmount
    return () => {
      mm1.revert();
      mm2.revert();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  });

  return (
    <>
      <div className="ourwork" data-scroll-container ref={scrollRef}>
        {/* Data Extraction Section */}
        <div className="content dataextraction">
          <div className="left">
            <div className="desktopContent">
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/1HSoyzFgO3fB2RwdFModCtURMjQj8F3L8CTxnAlQuwwc/edit#gid=0">16000+ Emails on a multipage webpage <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3> <br />
                <p>
                  A client came to me with a website that had a Cloudflare
                  barrier, making it tough to scrape. They needed over 16,000
                  emails, but previous attempts had failed due to the protection
                  layer. <br />
                  <br /> ✅ I proposed using Python Selenium along with cookies
                  to bypass Cloudflare, allowing me to gather the necessary data
                  efficiently. Within just 24 hours, I delivered a
                  well-organized Excel sheet, complete with all the required
                  data and no errors. <br />
                  <br /> 🎉 The client was thrilled with the fast turnaround and
                  precision, praising how I handled the complexities and
                  provided a seamless solution.
                </p>
              </div>
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/1ClHnf3Or6RItu_29-11MYylPWQfs58uBTOZyG7iYI_w/edit?gid=410856148#gid=410856148">13k+ Contacts from Sales Navigator <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3> <br />
                <p>
                  A client needed to scrape over 13k contacts using Sales
                  Navigator with specific criteria such as targeted locations,
                  industries, and job titles. 💼 <br />
                  <br /> They were looking for precision and speed, as the data
                  was essential for their business outreach. 📈 <br />
                  <br /> ✅ Using Python and paid extraction tools, I created a
                  targeted search on Sales Navigator and completed the entire
                  data extraction within a day. Each contact matched the
                  client's specified criteria, ensuring high-quality results.
                  <br />
                  <br /> The client was so impressed by the speed and accuracy
                  that they left a glowing 5-star review with an appreciative
                  note, highlighting how my solution exceeded their
                  expectations. ⭐
                </p>
              </div>
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/1CGJT-pNnxbU-WDuanWsMhq2vqCLX_MigHi75jJXZ-vY/edit?gid=148781015#gid=148781015">Products Scraping Ecommerce Platforms <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3> <br />
                <p>
                  A client asked me to scrape product data from an e-commerce
                  platform, which included some tricky elements like dynamically
                  loading sizes for each product. 🛍️ <br /> <br /> ✅ I tackled
                  the challenge using Python automation and successfully
                  extracted all product details, including sizes. The client was
                  thrilled with the accuracy and asked me to scrape data from
                  four more e-commerce sources. I delivered all five projects
                  within the agreed timeline. <br /> <br /> The client was
                  overjoyed with the consistency and speed of my work,
                  emphasizing how smoothly the entire process went from start to
                  finish. 🎯
                </p>
              </div>
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/1cZpKh_XjoGbjgK13ZVej1-tcmcRy5p92Uv9Ffd1_dhc/edit?gid=1265216553#gid=1265216553">Yelp Data Extraction <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3> <br />
                <p>
                  The client needed data scraped from Yelp, targeting a specific
                  keyword and location with a goal of obtaining 3k results.
                  However, Yelp's data protection and rate limits required
                  careful handling. 🔍 <br /> <br /> ✅ I used a combination of
                  proxies and Python scripts to bypass these limitations and
                  scrape 3.3k results. I also took the extra step to remove
                  duplicates, providing clean and ready-to-use data. <br />{" "}
                  <br /> The client was so pleased with the flawless execution
                  that they not only praised my work but also added a $70 bonus
                  for going above and beyond. 💰
                </p>
              </div>
            </div>
          </div>
          <div className="right">
            <div className="desktopPhotos">
              <div className="dphoto">
                <img src={dataext1} alt="" />
              </div>
              <div className="dphoto">
                <img src={dataext2} alt="" />
              </div>
              <div className="dphoto">
                <img src={dataext3} alt="" />
              </div>
              <div className="dphoto">
                <img src={dataext4} alt="" />
              </div>
            </div>
          </div>
        </div>

        {/* Lead Generation Section (Second Section) */}
        <div className="content leadgeneration">
          <div className="right">
            <div className="desktopPhotos">
              <div className="dphoto">
                <img src={leadgen1} alt="" />
              </div>
              <div className="dphoto">
                <img src={leadgen2} alt="" />
              </div>
              <div className="dphoto">
                <img src={leadgen3} alt="" />
              </div>
            </div>
          </div>
          <div className="left">
            <div className="desktopContent">
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/1DOQnTjnpprYwvv9jgeNzDrJPREa-2PZoOuHBl4wFae0/edit#gid=947815046">3600+ Contact Emails of USA Chamber of Commerce <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3><br />
                <p>
                  Client Ken reached out, needing to extract contacts from all
                  city chambers of commerce across the USA, specifically
                  targeting decision-makers. 🏛️ He wanted the information
                  compiled into a well-structured spreadsheet with verified
                  emails. <br /> <br /> ✅ I first scraped the USA Chamber of Commerce site to
                  gather all city chambers. Then, using Apollo, I extracted and
                  verified the contact details of key decision-makers. The
                  entire task was completed efficiently, and I delivered a
                  highly organized spreadsheet, exceeding the client's
                  expectations. <br /> <br /> The result? Ken was thrilled with the accuracy
                  and the speed of delivery. 📊
                </p>
              </div>
              <div className="desktopContentSection">
                <h3><a href="https://docs.google.com/spreadsheets/d/18FZxiGrbC9hW1mjjCkV9XoHVo5jNDqzo63ptYyCHkNU/edit?gid=0#gid=0">Manufacturing Business in USA <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a></h3><br />
                <p>
                  A client needed information on various manufacturing companies
                  in the USA, including industries like chemical manufacturing
                  and construction instruments. 🏗️ She required not just company
                  names but also key contact details for decision-makers. <br /> <br /> ✅ I
                  used a combination of internet research, Apollo, and LinkedIn
                  to track down the required companies and their active contact
                  people. Every piece of data was verified and presented neatly
                  in a comprehensive report. <br /> <br /> The client was impressed with the
                  thorough research and precision of my work, appreciating the
                  clear and organized output. 💡
                </p>
              </div>
              <div className="desktopContentSection">
                <h3>
                  <a href="https://docs.google.com/spreadsheets/d/1w2uPv5jXdYzATUSULYBPX_7UEvqt3N4GTDwO3s8uikI/edit?gid=1920464430#gid=1920464430">900 Contacts from Beach Resorts & Event Rental Companies in
                  USA <FiExternalLink style={{fontSize: "14px", color: "cyan"}}/></a>
                </h3><br />
                <p>
                  For this hourly project, the client asked for detailed
                  research on beach resorts and event rental companies in the
                  USA. 🏖️  <br /> <br /> Using Google Maps and internet research, I gathered
                  data on these small businesses and identified key contact
                  persons for each one. <br /> <br /> ✅ Over the span of 50 hours, I
                  delivered more than 900 high-quality records, meeting and
                  exceeding the client's expectations.  <br /> <br /> The client was incredibly
                  pleased with the level of detail and accuracy provided,
                  rewarding me with a 5-star rating. ⭐
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OurWork;
