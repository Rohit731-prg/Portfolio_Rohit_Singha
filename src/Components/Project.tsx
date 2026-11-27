import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FiArrowUpRight } from "react-icons/fi";

import ass_image1 from "../assets/projects/Assisment/image1.png"
import ass_image2 from "../assets/projects/Assisment/image2.png"
import ass_image3 from "../assets/projects/Assisment/image3.png"
import ass_image4 from "../assets/projects/Assisment/image4.png"
import ass_image5 from "../assets/projects/Assisment/image5.png"
import ass_image6 from "../assets/projects/Assisment/image6.png"

import SK_image1 from "../assets/projects/SmartKhata/image1.png"
import SK_image2 from "../assets/projects/SmartKhata/image2.png"
import SK_image3 from "../assets/projects/SmartKhata/image3.png"

import SS_image1 from "../assets/projects/SpentSmart/image1.png"
import SS_image2 from "../assets/projects/SpentSmart/image2.png"
import SS_image3 from "../assets/projects/SpentSmart/image3.png"
import SS_image4 from "../assets/projects/SpentSmart/image4.png"

interface ProjectSchema {
  name: string;
  type: string;
  description: string;
  skills: string[];
  images: string[];
  link?: string;
  live: string;
}

const Project = () => {
  const projectInfo: ProjectSchema[] = [
    {
      name: "Progressive Electrical",
      type: "Freelance client website",
      description: "Created a company website showcasing licensed electrical contracting, HT/LT infrastructure, transformer services, and turnkey solar EPC across Kolkata and North 24 Parganas.",
      skills: [],
      images: [],
      live: "https://progressive-electrical.vercel.app/",
    },
    {
      name: "Collaborative Assessment Platform",
      type: "Full-stack web application",
      description: "A real-time platform for group assessments, with collaborative messaging and AI-assisted study features.",
      skills: ["React", "Node.js", "Socket.io", "MongoDB", "TypeScript", "Generative AI", "RAG"],
      images: [ass_image1, ass_image2, ass_image3, ass_image4, ass_image5, ass_image6],
      link: "https://github.com/Rohit731-prg/Real-Time-Collaborative-Assessment-Platform",
      live: "https://real-time-collaborative-assessment-fh83.onrender.com/",
    },
    {
      name: "SpentSmart",
      type: "Web application",
      description: "A personal finance and investment tracker with portfolio monitoring, spending analytics, and AI-assisted insights.",
      skills: ["React", "TypeScript", "Python", "FastAPI", "Tailwind CSS", "Zustand", "Generative AI"],
      images: [SS_image1, SS_image2, SS_image3, SS_image4],
      link: "https://github.com/Rohit731-prg/SpentSmart",
      live: "https://spentsmart-client.onrender.com/",
    },
    {
      name: "SmartKhata",
      type: "Web application",
      description: "A retail management platform for small and mid-sized shops, covering inventory, customer billing, and AI-assisted business insights.",
      skills: ["React", "Express", "TypeScript", "Node.js", "Tailwind CSS", "Zustand", "Generative AI"],
      images: [SK_image1, SK_image2, SK_image3],
      link: "https://github.com/Rohit731-prg/SmartKhata",
      live: "https://smartkhata-1.onrender.com/",
    },
  ];

  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
  };

  return (
    <section id="section4" className="bg-paper py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">A few projects I&apos;ve worked on.</h2>
          </div>
          <a
            href="https://github.com/Rohit731-prg"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-2 text-sm font-bold text-teal"
          >
            Explore GitHub
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="mt-12 grid gap-7 lg:grid-cols-2">
          {projectInfo.map((project) => (
            <article
              key={project.name}
              className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_12px_35px_rgba(16,36,62,0.06)] transition-all hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(16,36,62,0.12)]"
            >
              {project.images.length > 0 ? (
                <div className="project-slider overflow-hidden">
                  <Slider {...sliderSettings}>
                    {project.images.map((image, imgIndex) => (
                      <div key={`${project.name}-${imgIndex}`}>
                        <img
                          src={image}
                          alt={`${project.name} preview ${imgIndex + 1}`}
                          className="h-[260px] w-full object-cover object-top sm:h-[320px]"
                          loading="lazy"
                        />
                      </div>
                    ))}
                  </Slider>
                </div>
              ) : (
                <div
                  role="img"
                  aria-label={`${project.name} freelance client website`}
                  className="relative grid h-[260px] place-items-center overflow-hidden bg-navy px-8 text-center text-white sm:h-[320px]"
                >
                  <div className="absolute -right-16 -top-24 h-72 w-72 rounded-full border border-white/10" />
                  <div className="absolute -bottom-36 -left-20 h-72 w-72 rounded-full border border-white/10" />
                  <div className="relative">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#69bdb3]">
                      Power &amp; solar infrastructure
                    </p>
                    <p className="mt-4 font-display text-4xl font-extrabold tracking-tight sm:text-5xl">
                      Progressive
                      <br />
                      Electrical
                    </p>
                    <p className="mt-4 text-sm font-medium text-white/60">
                      Kolkata &amp; North 24 Parganas
                    </p>
                  </div>
                </div>
              )}

              <div className="p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal">{project.type}</p>
                <h3 className="mt-2 font-display text-2xl font-extrabold text-ink">{project.name}</h3>
                <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-navy px-4 py-2.5 text-sm font-bold text-white transition-colors hover:bg-teal"
                  >
                    Live site
                    <FiArrowUpRight />
                  </a>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-bold text-ink transition-colors hover:border-teal hover:text-teal"
                    >
                      Source code
                      <FiArrowUpRight />
                    </a>
                  )}
                  <div className="flex flex-wrap gap-2 sm:ml-auto">
                    {project.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md bg-mist px-2.5 py-1.5 text-xs font-bold text-slate-600"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
