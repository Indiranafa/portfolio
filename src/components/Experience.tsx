// src/components/Experience.tsx

export default function Experience() {
  return (
    <section
      id="experience"
      className="
        min-h-[88vh]
        pt-20
        pb-10
        px-6
        scroll-mt-20
      "
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16 -mt-10">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Experience
          </h2>

          <div className="section-accent mx-auto mt-4" />

          <p className="text-zinc-400 mt-8 max-w-2xl mx-auto text-lg">
            Professional experience gained through internship
            and collaborative software development activities.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">

          <div
            className="
              absolute
              left-4
              top-0
              bottom-0
              w-[2px]
              bg-indigo-500/30
            "
          />

          <div className="relative pl-14">

            <div
              className="
                absolute
                left-0
                top-6
                w-8
                h-8
                rounded-full
                bg-indigo-500
                border-4
                border-zinc-950
                shadow-lg
                shadow-indigo-500/40
              "
            />

            <div
              className="
                bg-zinc-900/60
                border
                border-zinc-800
                rounded-2xl
                p-6
                hover:border-indigo-500/40
                hover:-translate-y-1
                transition-all
                duration-300
              "
            >

              <p className="text-indigo-400 font-medium mb-2">
                July 2022 – December 2022
              </p>

              <h3 className="text-xl font-bold text-white">
                PT Universal Big Data
              </h3>

              <p className="text-zinc-500 text-sm mt-1">
                Malang, East Java
              </p>

              <p className="text-base text-white mt-4 font-medium">
                Software Engineering Intern
              </p>

              <ul className="mt-5 space-y-3 text-zinc-400 text-sm leading-7">
                <li>
                  • Collaborated with the development team in
                  software maintenance and project support activities.
                </li>

                <li>
                  • Assisted in software testing and debugging to
                  ensure application quality and reliability.
                </li>

                <li>
                  • Worked with PHP and MySQL for application support
                  and database-related tasks.
                </li>

                <li>
                  • Created and maintained technical documentation
                  to support project continuity and knowledge sharing.
                </li>
              </ul>

              <div className="flex flex-wrap gap-2 mt-6">
                {[
                  "PHP",
                  "MySQL",
                  "Software Testing",
                  "Technical Documentation",
                  "Team Collaboration",
                ].map((tech) => (
                  <span
                    key={tech}
                    className="
                      px-3
                      py-1
                      rounded-full
                      bg-indigo-500/10
                      border
                      border-indigo-500/20
                      text-indigo-300
                      text-xs
                    "
                  >
                    {tech}
                  </span>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}