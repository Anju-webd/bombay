// Navbar slide-in from top
gsap.from("nav", {
  y: -80,
  opacity: 0,
  duration: 1
});

// Hero text fade-in
gsap.from(".hero h1", {
  opacity: 0,
  y: 50,
  duration: 1.2,
  delay: 0.5
});

gsap.from(".hero p", {
  opacity: 0,
  y: 30,
  duration: 1,
  delay: 1
});

// Button pulse effect
gsap.to(".btn", {
  scale: 1.05,
  repeat: -1,
  yoyo: true,
  duration: 0.8,
  delay: 1.5
});

// Scroll-triggered fade-in
gsap.from(".info", {
  opacity: 0,
  y: 50,
  duration: 1,
  scrollTrigger: {
    trigger: ".info",
    start: "top 80%",
  }
});
