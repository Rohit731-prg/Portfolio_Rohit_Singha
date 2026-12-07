import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiCheck } from "react-icons/fi";

function Contact() {
  return (
    <footer id="section5" className="bg-navy text-white">
      <div id="pricing" className="section-shell border-b border-white/10 py-20">
        <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#69bdb3]">Freelance Services & Pricing</p>
        <h2 className="mt-4 font-display text-4xl font-extrabold leading-[1.05] md:text-5xl">Clear pricing. No surprises.</h2>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-white/70">50% upfront to start • 50% on delivery • Free 15-min discovery call to scope your project.</p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {[
            { title: "Business Website + AI Chatbot", price: "₹25,000+", usd: "from $299", desc: "5-8 page website + FAQ chatbot trained on your business data.", features: ["Mobile responsive", "RAG chatbot from your PDFs / site", "Admin to update FAQs", "Deployed on Vercel"] },
            { title: "RAG Knowledge Assistant", price: "₹40,000+", usd: "from $499", desc: "Chat with your docs. Answers with sources shown.", features: ["Upload PDFs / URLs", "User login + history", "Source citations", "Docker + Render deployment"], popular: true },
            { title: "MERN Dashboard / MVP", price: "₹35,000+", usd: "from $399", desc: "Full CRUD app, auth, admin panel, dashboard.", features: ["Auth + Roles", "Admin panel", "Charts & analytics", "Payment ready"] },
          ].map((pkg) => (
            <div key={pkg.title} className={`rounded-2xl border p-6 ${pkg.popular ? "border-[#69bdb3] bg-white/10" : "border-white/15 bg-white/5"}`}>
              {pkg.popular && <span className="mb-3 inline-block rounded-full bg-[#69bdb3] px-3 py-1 text-xs font-extrabold text-navy">MOST POPULAR</span>}
              <h3 className="font-display text-xl font-extrabold">{pkg.title}</h3>
              <p className="mt-2 text-3xl font-extrabold">{pkg.price}</p>
              <p className="text-xs font-semibold text-white/60">{pkg.usd} for international clients</p>
              <p className="mt-3 text-sm leading-6 text-white/70">{pkg.desc}</p>
              <ul className="mt-4 space-y-2">
                {pkg.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-white/80"><FiCheck className="mt-0.5 shrink-0 text-[#69bdb3]" />{f}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-xs text-white/50">Prices are starting points. Final quote depends on scope — I share a 1-page proposal within 24h of our call.</p>
      </div>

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
            <p className="mt-5 max-w-xl text-sm leading-6 text-white/70">How it works: 1. Free 15-min call → 2. Proposal in 24h → 3. 50% upfront → 4. Delivery in 7-14 days.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://wa.me/919883583218?text=Hi%20Rohit%2C%20I%20want%20to%20discuss%20a%20project."
              target="_blank"
              rel="noreferrer"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-[#25D366] px-6 py-4 text-sm font-bold text-navy transition-all hover:-translate-y-1"
            >
              <FaWhatsapp />
              WhatsApp Me
              <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
            <a
              href="mailto:rohitsingha.bca@gmail.com"
              className="group inline-flex w-fit items-center gap-3 rounded-full bg-white px-6 py-4 text-sm font-bold text-navy transition-all hover:-translate-y-1 hover:bg-[#69bdb3]"
            >
              <FiMail />
              Send an email
              <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
            </a>
          </div>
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
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-white/40">Phone / WhatsApp</p>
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
          <p>MERN + RAG Developer • Designed and built with React.</p>
        </div>
      </div>
    </footer>
  );
}

export default Contact;