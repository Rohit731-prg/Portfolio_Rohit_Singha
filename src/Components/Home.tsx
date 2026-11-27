import { FiArrowDownRight, FiArrowUpRight, FiCheckCircle, FiFileText } from "react-icons/fi";
import pic from "../assets/pic.png";

function Home() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section id="section1" className="hero-grid overflow-hidden border-b border-slate-200/70">
      <section className="section-shell grid min-h-[calc(100vh-72px)] items-center gap-12 py-16 lg:grid-cols-[1.15fr_0.85fr] lg:py-20">
        <div className="max-w-3xl">
          <div className="mb-7 flex items-center gap-3">
            <span className="h-2.5 w-2.5 rounded-full bg-teal shadow-[0_0_0_6px_rgba(20,125,115,0.10)]" />
            <p className="text-sm font-bold uppercase tracking-[0.14em] text-slate-500">
              Available for opportunities
            </p>
          </div>

          <p className="mb-3 text-lg font-semibold text-teal">Hello, I&apos;m Rohit.</p>
          <h1 className="font-display text-[clamp(3rem,7vw,6.25rem)] font-extrabold leading-[0.95] tracking-[-0.065em] text-ink">
            I build web products
            <br />
            <span className="text-teal">that make work simpler.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-slate-600">
            I&apos;m a full-stack developer who enjoys turning real workflows into clear,
            reliable web products. As an MCA student, I&apos;m also beginning to explore
            data science and machine learning through academic study.
          </p>

          <div className="mt-9 flex flex-wrap gap-3">
            <button
              onClick={() => scrollTo("section4")}
              className="group inline-flex items-center gap-3 rounded-full bg-navy px-6 py-3.5 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-teal"
            >
              View selected work
              <FiArrowDownRight className="transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>
            <a
              href="mailto:rohitsingha.bca@gmail.com"
              className="inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3.5 text-sm font-bold text-ink transition-all hover:-translate-y-1 hover:border-teal"
            >
              Start a conversation
              <FiArrowUpRight />
            </a>
            <a
              href="https://drive.google.com/file/d/16MljKOd5-6ONeZJg3pae71cYcuNwrAdh/view"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-3 rounded-full border border-slate-300 px-6 py-3.5 text-sm font-bold text-ink transition-all hover:-translate-y-1 hover:border-teal hover:text-teal"
            >
              Resume
              <FiFileText />
            </a>
          </div>

          <div className="mt-12 grid max-w-xl grid-cols-2 gap-y-6 border-t border-slate-200 pt-6 sm:grid-cols-4">
            <div>
              <p className="font-display text-2xl font-extrabold text-ink">04</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Featured projects</p>
            </div>
            <div className="sm:border-l sm:border-slate-200 sm:pl-5">
              <p className="font-display text-2xl font-extrabold text-ink">MERN</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Stack</p>
            </div>
            <div className="sm:border-l sm:border-slate-200 sm:pl-5">
              <p className="font-display text-2xl font-extrabold text-ink">BCA</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Graduate</p>
            </div>
            <div className="sm:border-l sm:border-slate-200 sm:pl-5">
              <p className="font-display text-2xl font-extrabold text-ink">MCA</p>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-slate-500">Student</p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[470px]">
          <div className="absolute -inset-5 rounded-[2.25rem] border border-teal/15 rotate-3" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] bg-navy shadow-[0_28px_70px_rgba(16,36,62,0.18)]">
            <img
              src={pic}
              alt="Rohit Singha"
              className="h-full w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy/80 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/20 bg-navy/75 px-5 py-4 text-white backdrop-blur-md">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-white/60">Based in</p>
                <p className="mt-1 font-display font-bold">India</p>
              </div>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-coral text-navy">
                <FiCheckCircle size={16} />
              </span>
            </div>
          </div>
        </div>
      </section>
    </section>
  );
}

export default Home;
