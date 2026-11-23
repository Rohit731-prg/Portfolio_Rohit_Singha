function About() {
  return (
    <section id="section2" className="bg-white py-24 md:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-20">
        <div>
          <p className="eyebrow">About me</p>
          <h2 className="section-title">Engineering with purpose.</h2>
        </div>

        <div>
          <p className="font-display text-2xl font-semibold leading-relaxed text-ink md:text-3xl md:leading-[1.45]">
            I turn complex requirements into{" "}
            <span className="text-teal">clear, dependable, and enjoyable</span>{" "}
            digital products.
          </p>
          <div className="mt-8 grid gap-6 border-t border-slate-200 pt-8 sm:grid-cols-2">
            <p className="leading-7 text-slate-600">
              I&apos;m a BCA graduate and full-stack developer specializing in React,
              Node.js, Express, and MongoDB. I care about maintainable code,
              intuitive interfaces, and systems that perform well in the real world.
            </p>
            <p className="leading-7 text-slate-600">
              Currently, I work at SocialDrive, contributing to production-ready
              applications and continuously improving my skills. I&apos;m looking for
              opportunities where thoughtful engineering creates measurable impact.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            {["Clean architecture", "Responsive UI", "REST APIs", "Real-time features"].map((value) => (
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
