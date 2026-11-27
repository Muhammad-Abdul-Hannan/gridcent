import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Pins the image column and slides each photo in as its project heading scrolls into view.
// Must be called inside gsap.matchMedia().add() so everything reverts automatically.
export const setupSectionScroll = (sectionId) => {
  const section = `.ourwork .${sectionId}`;
  const details = gsap.utils.toArray(
    `${section} .desktopContentSection:not(:first-child)`
  );
  const photos = gsap.utils.toArray(`${section} .dphoto:not(:first-child)`);

  gsap.set(photos, { yPercent: 101 });

  ScrollTrigger.create({
    trigger: section,
    start: "top 8%",
    end: "bottom bottom",
    pin: `${section} .right`,
    invalidateOnRefresh: true,
  });

  details.forEach((detail, index) => {
    if (!photos[index]) return;
    gsap.to(photos[index], {
      yPercent: 0,
      ease: "none",
      scrollTrigger: {
        trigger: detail.querySelector("h3"),
        start: "top 80%",
        end: "top 50%",
        scrub: true,
      },
    });
  });
};