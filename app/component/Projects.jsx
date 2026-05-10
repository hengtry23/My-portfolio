"use client";

import Link from "next/link";

export default function Projects() {
  const projects = [
    {
      title: "OpenCV",
      desc: "Use Camera to Detect people in the mall or market",
      image: "/images/Cv2.jpg",
      video: "/videos/portfolio.mp4",
      link: "/projects/portfolio",
    },
    {
      title: "Car Racing Game",
      desc: "Python racing game with enemies, coins and score system.",
      image: "/images/cargame.jpg",
      video: "/videos/racing.mp4",
      link: "/projects/racing",
    },
    {
      title: "Landing Page",
      desc: "Responsive landing page with smooth animation.",
      image: "/images/landing.jpg",
      video: "/videos/landing.mp4",
      link: "/projects/landing",
    },
    {
      title: "E-Commerce Store",
      desc: "Shopping website with cart and checkout UI.",
      image: "/images/store.jpg",
      video: "/videos/store.mp4",
      link: "/projects/store",
    },
  ];

  return (
    <section
      id="projects"
      className="max-w-6xl mx-auto px-6 py-12 text-white"
    >
      {/* TITLE */}
      <h2 className="text-3xl font-bold mb-4 ">My Project</h2>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-10">
        {projects.map((project, index) => (
          <Link key={index} href={project.link}>
            <div className="bg-white/10 rounded-3xl overflow-hidden hover:scale-[1.04] transition duration-300 cursor-pointer flex flex-col shadow-xl hover:shadow-cyan-500/30">

              {/* IMAGE COVER */}
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-72 object-cover"
              />

              {/* CONTENT */}
              <div className="p-7 text-center flex flex-col items-center">
                <h3 className="text-4xl font-bold mb-3">
                  {project.title}
                </h3>

                <p className="text-slate-300 text-lg leading-7 max-w-lg">
                  {project.desc}
                </p>

                <span className="text-cyan-400 font-semibold text-lg mt-5">
                  View Project →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}