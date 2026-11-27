function About() {
  return (
    <section id="section2" className="bg-white py-24 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="eyebrow">About me</p>
          <h2 className="section-title">Practical software, built with care.</h2>
        </div>

        <div>
          <p className="font-display text-2xl font-semibold leading-relaxed text-ink md:text-3xl md:leading-[1.45]">
            I enjoy turning everyday workflows into{" "}
            <span className="text-teal">clear, dependable web products.</span>
          </p>
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
            <p className="leading-7 text-slate-600">
              I&apos;m a BCA graduate and final-year MCA student specializing in
              full-stack web development with the MERN stack (MongoDB, Express,
              React, Node.js). I focus on scalable backend architecture,
              maintainable code, and intuitive user interfaces.
            </p>
            <p className="leading-7 text-slate-600">
              I spent over a year at SocialDrive, including six months as a
              full-time developer, working primarily on backend systems and
              production software. I&apos;m now open to roles and freelance work
              where thoughtful engineering is valued.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {[
              "Backend architecture",
              "MERN stack",
              "REST APIs",
              "Real-time features",
            ].map((value) => (
              <span
                key={value}
                className="rounded-full bg-mist px-4 py-2 text-sm font-bold text-slate-700"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;