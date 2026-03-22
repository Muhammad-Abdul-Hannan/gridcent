import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import "./index.css";
import "./assets/css/responsive.css";
import Header from "./Components/Header.jsx";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Solutions from "./Solutions/Solutions";
import OurWork from "./OurWork/OurWork";
import Footer from "./Components/Footer.jsx";
import SocialIcons from "./Components/SocialIcons.jsx";
import Team from "./Team/Team.jsx";
import Contact from "./ContactUs/Contact.jsx";
import Insights from "./Insights/Insights.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Header />
      <SocialIcons />
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/Solutions" element={<Solutions />} />
        <Route path="/OurWork" element={<OurWork />} />
        <Route path="/Insights" element={<Insights />} />
        <Route path="/Team" element={<Team />} />
        <Route path="/Contact" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  </StrictMode>
);
