// src/components/Skills.tsx

const skillCategories = [
  {
    title: "Frontend",
    description: "Building responsive and interactive user interfaces.",
    skills: [
      "HTML",
      "CSS",
      "JavaScript",
      "TypeScript",
      "Next.js",
    ],
  },
  {
    title: "Backend",
    description: "Developing APIs, databases, and server-side logic.",
    skills: [
      "PHP",
      "Laravel",
      "MySQL",
      "Supabase",
    ],
  },
  {
    title: "Tools & Mobile",
    description: "Tools and technologies for development workflow.",
    skills: [
      "Flutter",
      "Firebase",
      "ESP32",
      "Git",
      "GitHub",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="
        min-h-[88vh]
        flex
        items-center
        px-6
        pt-20
        pb-10
        scroll-mt-20
      "
    >
      <div className="max-w-6xl mx-auto w-full">

        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Skills
          </h2>

          <div className="section-accent mx-auto mt-4" />

          <p className="text-zinc-400 mt-6 max-w-2xl mx-auto text-lg">
            Technologies and tools that I use to build modern
            web, mobile, and IoT applications.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {skillCategories.map((category) => (
            <div
              key={category.title}
              className="
                bg-zinc-900/50
                border
                border-white/10
                rounded-2xl
                p-6
                backdrop-blur-sm
                hover:border-indigo-500/40
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <h3 className="text-xl font-semibold text-white mb-3">
                {category.title}
              </h3>

              <p className="text-zinc-400 text-sm mb-6 leading-relaxed">
                {category.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="
                      px-3
                      py-2
                      rounded-full
                      bg-indigo-500/10
                      border
                      border-indigo-500/20
                      text-indigo-300
                      text-xs
                    "
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}