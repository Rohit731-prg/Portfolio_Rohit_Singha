import {
  FaGithub,
  FaNodeJs,
  FaReact,
  FaPython,
  FaBrain,
  FaDocker
} from "react-icons/fa";
import { BiLogoPostgresql } from "react-icons/bi";
import { DiJavascript } from "react-icons/di";
import { SiExpress, SiMongodb, SiTypescript, SiFastapi, SiOpenai, SiLangchain, SiRender, SiVercel, SiFineco } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";

const skillLists = [
  { icon: <DiJavascript />, name: "JavaScript" },
  { icon: <SiTypescript />, name: "TypeScript" },
  { icon: <FaPython />, name: "Python" },
  { icon: <FaReact />, name: "React.js" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <BiLogoPostgresql />, name: "PostgreSQL" },
  { icon: <SiFastapi />, name: "FastAPI" },
  { icon: <RiTailwindCssFill />, name: "Tailwind CSS" },
  // --- AI / RAG - Your Premium Stack ---
  { icon: <SiOpenai />, name: "OpenAI API" },
  { icon: <SiLangchain />, name: "LangChain" },
  { icon: <SiFineco />, name: "Pinecone / ChromaDB" },
  { icon: <FaBrain />, name: "RAG Systems" },
  // --- Deployment - Your Differentiator ---
  { icon: <FaDocker />, name: "Docker" },
  { icon: <SiVercel />, name: "Vercel" },
  { icon: <SiRender />, name: "Render" },
  { icon: <FaGithub />, name: "Git & GitHub" },
];

const experience = [
  {
    period: "2025 JUL — 2025 DEC",
    role: "Full-Time Developer",
    company: "SocialDrive",
    detail:
      "Built and maintained production web applications, implementing APIs, authentication flows, and data-driven interfaces.",
  },
  {
    period: "2024 OCT— 2025 JUN",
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
          <h2 className="section-title !text-white">Tools I work with</h2>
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

        <div className="mt-12 border-l-2 border-[#69bdb3] pl-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#69bdb3]">
            Currently learning
          </p>
          <h3 className="mt-2 font-display text-xl font-bold text-white">
            Data science & machine learning
          </h3>
          <p className="mt-2 max-w-2xl text-sm leading-7 text-white/65">
            I&apos;m learning the fundamentals through academic study. This is a
            developing interest, not a professional specialty.
          </p>
        </div>

        <div className="mt-20">
          <p className="font-display text-sm font-bold uppercase tracking-[0.16em] text-[#69bdb3]">
            Experience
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
