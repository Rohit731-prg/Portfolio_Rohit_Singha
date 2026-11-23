import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { FiArrowUpRight } from "react-icons/fi";

import ChatPic1 from "../assets/projects/chatHub/pic1.png";
import ChatPic2 from "../assets/projects/chatHub/pic2.png";
import ChatPic3 from "../assets/projects/chatHub/pic3.png";
import ChatPic4 from "../assets/projects/chatHub/pic4.png";
import wea1 from "../assets/projects/weatherApp/wea1.png";
import wea2 from "../assets/projects/weatherApp/wea2.png";
import re1 from "../assets/projects/recipe/re1.png";
import re2 from "../assets/projects/recipe/re2.png";
import re3 from "../assets/projects/recipe/re3.png";
import re4 from "../assets/projects/recipe/re4.png";
import blog1 from "../assets/projects/blog/blog1.png";
import blog2 from "../assets/projects/blog/blog2.png";
import blog3 from "../assets/projects/blog/blog3.png";
import blog4 from "../assets/projects/blog/blog4.png";
import blog6 from "../assets/projects/blog/blog6.png";
import blog7 from "../assets/projects/blog/blog7.png";
import blog8 from "../assets/projects/blog/blog8.png";

interface ProjectSchema {
  name: string;
  type: string;
  description: string;
  skills: string[];
  images: string[];
  link: string;
}

const Project = () => {
  const projectInfo: ProjectSchema[] = [
    {
      name: "ChatHub",
      type: "Full-stack application",
      description: "Real-time communication platform with authentication, private messaging, media sharing, and a scalable Socket.io backend.",
      skills: ["React", "Node.js", "Socket.io", "MongoDB", "Cloudinary"],
      images: [ChatPic1, ChatPic2, ChatPic3, ChatPic4],
      link: "https://github.com/Rohit731-prg/ChatHub",
    },
    {
      name: "Blog Platform",
      type: "Full-stack application",
      description: "Content platform for publishing and managing posts with secure accounts, rich media, and a responsive reading experience.",
      skills: ["React", "Express", "MongoDB", "Zustand", "Cloudinary"],
      images: [blog1, blog2, blog3, blog4, blog6, blog7, blog8],
      link: "https://github.com/Rohit731-prg/Blog-App",
    },
    {
      name: "Recipe Finder",
      type: "Frontend application",
      description: "A polished recipe discovery interface with searchable data, dietary filters, and clear, actionable cooking results.",
      skills: ["React", "Edamam API", "Tailwind CSS", "Context API"],
      images: [re1, re2, re3, re4],
      link: "https://github.com/Rohit731-prg/Recipe-Finder",
    },
    {
      name: "Weather Dashboard",
      type: "Frontend application",
      description: "A location-aware weather dashboard presenting current conditions and forecasts through a focused, data-rich interface.",
      skills: ["React", "OpenWeather API", "Tailwind CSS", "React Router"],
      images: [wea1, wea2],
      link: "https://github.com/Rohit731-prg/Weather-App",
    },
  ];

  const sliderSettings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
  };

  return (
    <section id="section4" className="bg-paper py-24 md:py-32">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow">Selected work</p>
            <h2 className="section-title">Projects with purpose.</h2>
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

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.12em] text-teal">{project.type}</p>
                    <h3 className="mt-2 font-display text-2xl font-extrabold text-ink">{project.name}</h3>
                  </div>
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.name} on GitHub`}
                    className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 text-ink transition-all group-hover:border-teal group-hover:bg-teal group-hover:text-white"
                  >
                    <FiArrowUpRight size={18} />
                  </a>
                </div>
                <p className="mt-4 text-sm leading-7 text-slate-600">{project.description}</p>
                <div className="mt-5 flex flex-wrap gap-2">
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
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
