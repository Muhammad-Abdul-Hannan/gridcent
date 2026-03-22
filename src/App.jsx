import React, { useEffect, useRef } from "react";
import LocomotiveScroll from "locomotive-scroll";
import "locomotive-scroll/dist/locomotive-scroll.css";
import Home from "./Components/Home.jsx";
import About from "./Components/About.jsx";
import Services from "./Components/Services.jsx";

const App = () => {
  // Create a ref for the scroll container
  const scrollRef = useRef(null);

  useEffect(() => {
    // Initialize Locomotive Scroll only when the component is mounted
    const locomotiveScroll = new LocomotiveScroll({
      el: scrollRef.current,
      smooth: true, // Enable smooth scrolling
      getDirection: true,
      reloadOnContextChange: true,
    });

    // Optional: Reset scroll position when component mounts
    window.scrollTo(0, 0);

    // Refresh or destroy Locomotive Scroll when the component is unmounted
    return () => {
      if (locomotiveScroll) locomotiveScroll.destroy();
    };
  }, []); // Only runs on mount and unmount

  return (
    <div data-scroll-container ref={scrollRef}>
      <Home />
      <About />
      <Services />
    </div>
  );
};

export default App;
