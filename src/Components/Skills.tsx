import {
  FaCss3Alt,
  FaGithub,
  FaHtml5,
  FaNodeJs,
  FaReact,
} from "react-icons/fa";
import { DiJavascript } from "react-icons/di";
import { SiExpress, SiMongodb, SiTypescript } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

const skillLists = [
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <DiJavascript />, name: "JavaScript" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <FaReact />, name: "React.js" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <RiTailwindCssFill />, name: "Tailwind CSS" },
  { icon: <FaGithub />, name: "Git & GitHub" },
];

const experience = [
  {
    period: "2025 — Present",
    role: "Full-Time Developer",
    company: "SocialDrive",
    detail:
      "Building and maintaining production web applications, implementing robust APIs, authentication flows, and data-driven interfaces.",
  },
  {
    period: "2024 — 2025",
    role: "Developer Intern",
    company: "SocialDrive",
    detail:
      "Contributed to full-stack projects using React, Zustand, Node.js, Express, MongoDB, REST APIs, Cloudinary, and transactional messaging.",
  },
  {
    period: "2024 — Present",
    role: "Independent Developer",
    company: "Personal & client projects",
    detail:
      "Designed and deployed complete applications while strengthening performance, accessibility, maintainability, and modern web practices.",
  },
];

function Skills() {
  return (
    <section id="section3" className="bg-navy py-24 text-white md:py-32">
      <div className="section-shell">
        <div>
          <p className="eyebrow !text-[#69bdb3]">Capabilities</p>
          <h2 className="section-title !text-white">Skills & experience</h2>
        </div>

        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {skillLists.map((item) => (
            <div
              key={item.name}
              className="group flex min-h-24 items-center gap-4 rounded-xl border border-white/10 bg-white/[0.045] px-5 transition-all hover:-translate-y-1 hover:border-[#69bdb3]/60 hover:bg-white/[0.08]"
            >
              <span className="text-3xl text-[#69bdb3] transition-transform group-hover:scale-110">
                {item.icon}
              </span>
              <p className="font-display text-sm font-bold">{item.name}</p>
            </div>
          ))}
        </div>

        <div className="mt-20">
          <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#69bdb3]">
            Professional journey
          </p>
          <div className="mt-7 border-t border-white/10">
            {experience.map((item) => (
              <article
                key={`${item.company}-${item.period}`}
                className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-[180px_260px_1fr]"
              >
                <p className="text-sm font-semibold text-white/45">{item.period}</p>
                <div>
                  <h3 className="font-display text-lg font-bold">{item.role}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#69bdb3]">{item.company}</p>
                </div>
                <p className="text-sm leading-7 text-white/65">{item.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;
