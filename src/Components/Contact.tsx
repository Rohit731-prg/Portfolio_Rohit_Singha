import { FaGithub, FaLinkedin } from "react-icons/fa";
import { FiArrowUpRight, FiMail } from "react-icons/fi";

function Contact() {
  return (
    <footer id="section5" className="bg-navy text-white">
      <div className="section-shell py-20 md:py-24">
        <div className="grid items-end gap-12 border-b border-white/10 pb-16 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#69bdb3]">
              Let&apos;s work together
            </p>
            <h2 className="mt-5 max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-[-0.04em] md:text-6xl">
              Have a project in mind?
              <br />
              <span className="text-[#69bdb3]">Let&apos;s build it.</span>
            </h2>
          </div>
          <a
            href="mailto:rohitsingha.bca@gmail.com"
            className="group inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-navy transition-all hover:-translate-y-1 hover:bg-[#69bdb3]"
          >
            <FiMail />
            Send an email
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
          </a>
        </div>

        <div className="grid gap-8 pt-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">Email</p>
            <a
              href="mailto:rohitsingha.bca@gmail.com"
              className="mt-3 inline-block text-sm font-semibold text-white/80 hover:text-[#69bdb3]"
            >
              rohitsingha.bca@gmail.com
            </a>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">Phone</p>
            <a href="tel:+919883583218" className="mt-3 inline-block text-sm font-semibold text-white/80 hover:text-[#69bdb3]">
              +91 98835 83218
            </a>
          </div>
          <div className="sm:col-span-2 lg:col-span-1">
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">Social</p>
            <div className="mt-3 flex gap-3">
              <a
                href="https://github.com/Rohit731-prg"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-[#69bdb3] hover:text-[#69bdb3]"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/rohit-singha-55477b308/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 text-white/80 transition-all hover:border-[#69bdb3] hover:text-[#69bdb3]"
              >
                <FaLinkedin />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs font-semibold text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Rohit Singha</p>
          <p>Designed and built with React.</p>
        </div>
      </div>
    </footer>
  );
}

export default Contact;
