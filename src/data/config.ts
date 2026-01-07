const config = {
  title: "Pratham Debnath | Full-Stack Developer",
  description: {
    long: "Explore the portfolio of Pratham Debnath, a full-stack developer and creative technologist specializing in interactive web experiences, 3D animations, and innovative projects. Discover my latest work, including Coding Ducks, AiirVik Creative Canvas, Ghostchat, and more. Let's build something amazing together!",
    short:
      "Discover the portfolio of Pratham Debnath, a full-stack developer creating interactive web experiences and innovative projects.",
  },
  keywords: [
    "Pratham Debnath",
    "portfolio",
    "full-stack developer",
    "creative technologist",
    "web development",
    "3D animations",
    "interactive websites",
    "Coding Ducks",
    "AiirVik Creative Canvas",
    "Ghostchat",
    "web design",
    "GSAP",
    "React",
    "Next.js",
    "Spline",
    "Framer Motion",
  ],
  author: "Pratham Debnath",
  email: "premdebnath08@gmail.com",
  site: "https://nareshkhatri.site",

  // for github stars button
  githubUsername: "isthatpratham",
  githubRepo: "3d-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    instagram: "https://www.instagram.com/prathamfrsure/",
    linkedin: "https://www.linkedin.com/in/pratham-debnath-894471314/",
    facebook: "https://www.facebook.com/HotChaddi/",
    github: "https://github.com/isthatpratham",
  },
};
export { config };
