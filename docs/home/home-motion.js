(function () {
  "use strict";

  var reduceMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion) {
    // CSS cannot stop media playback; pause decorative autoplay video as well.
    document.querySelectorAll("video[autoplay]").forEach(function (video) {
      video.pause();
    });
    return;
  }

  if (!("IntersectionObserver" in window)) return;

  var root = document.documentElement;
  root.classList.add("motion-enabled");

  var selectors = [
    ".hero-copy",
    ".hero-media",
    ".section-intro",
    ".work-heading",
    ".audience-card",
    ".problem-grid > a",
    ".work-card",
    ".testimonial-card",
    ".engagement-card",
    ".free-tool-card",
    ".guides-grid > a",
    ".faq-list details",
    ".closing-inner"
  ];

  var elements = document.querySelectorAll(selectors.join(","));
  if (!elements.length) return;

  var groups = new Map();
  elements.forEach(function (element) {
    element.classList.add("motion-reveal");
    var parent = element.parentElement;
    var index = groups.get(parent) || 0;
    element.style.setProperty("--motion-order", index);
    groups.set(parent, index + 1);
  });

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, {
    root: null,
    rootMargin: "0px 0px -7% 0px",
    threshold: 0.08
  });

  elements.forEach(function (element) {
    var rect = element.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.92) {
      element.classList.add("is-visible");
    } else {
      observer.observe(element);
    }
  });
})();
