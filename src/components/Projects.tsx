import Image from "next/image";

const projects = [
  {
    name: "JTIntern",
    image: "/image/jti.png",
    desc: "Internship recommendation platform that helps students find suitable internship opportunities based on their skills and interests.",
    stack: ["Laravel", "PHP", "MySQL"],
    github: "https://github.com/Rendhazuper/JTIintern.git",
    certificate: "/file/HKI - JTI Intern 2025.pdf",
  },
  {
    name: "Jawara Mobile",
    image: "/image/jawara.png",
    desc: "Resident management mobile application with citizen administration, family records, and role-based access control.",
    stack: ["Flutter", "Supabase"],
    github: "https://github.com/FarhanMawaludin/Jawara_Mobile.git",
  },
  {
    name: "Smart Plant Auto Watering System",
    image: "/image/smartplant.png",
    desc: "IoT-based smart watering system with real-time monitoring and automated irrigation based on environmental conditions.",
    stack: ["ESP32", "IoT", "Firebase"],
    github: "https://github.com/YanDaffaPutraLiandhie/PBL-KELOMPOK-3.git",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="min-h-[88vh] pt-20 pb-10 px-6 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16 -mt-10">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Projects
          </h2>

          <div className="section-accent mx-auto mt-4" />

          <p className="text-zinc-400 mt-8 max-w-2xl mx-auto text-lg">
            Some projects that I have developed during academic
            activities, internships, and personal learning.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div
              key={project.name}
              className="
                bg-zinc-900/60
                border
                border-zinc-800
                rounded-2xl
                overflow-hidden
                hover:border-indigo-500/40
                hover:-translate-y-2
                transition-all
                duration-300
                flex
                flex-col
                h-full
              "
            >
              {/* Project Image */}
              <div className="relative h-64 bg-zinc-950 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.name}
                  fill
                  className="
                    object-cover
                    object-top
                    transition-transform
                    duration-500
                    hover:scale-105
                  "
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-2xl font-bold text-white mb-3">
                  {project.name}
                </h3>

                <p className="text-zinc-400 leading-relaxed mb-5 flex-1">
                  {project.desc}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.stack.map((tech) => (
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
                        text-sm
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* HKI Badge */}
                {project.certificate && (
                  <div className="mb-5">
                    <span
                      className="
                        inline-flex
                        items-center
                        gap-2
                        px-3
                        py-2
                        rounded-full
                        bg-amber-500/10
                        border
                        border-amber-500/20
                        text-amber-300
                        text-xs
                        font-medium
                      "
                    >
                      🏆 HKI Registered
                    </span>
                  </div>
                )}

                {/* Buttons */}
                <div
                  className={
                    project.certificate
                      ? "grid grid-cols-2 gap-3 mt-auto"
                      : "grid grid-cols-1 mt-auto"
                  }
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="
                      text-center
                      py-3
                      rounded-xl
                      bg-indigo-600
                      hover:bg-indigo-500
                      text-white
                      font-medium
                      transition-all
                    "
                  >
                    GitHub
                  </a>

                  {project.certificate && (
                    <a
                      href={project.certificate}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        text-center
                        py-3
                        rounded-xl
                        border
                        border-amber-500/30
                        bg-amber-500/10
                        hover:bg-amber-500/20
                        text-amber-300
                        font-medium
                        transition-all
                      "
                    >
                      View HKI
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}