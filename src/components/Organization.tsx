// src/components/Organization.tsx

const organizations = [
  {
    period: "2024 – 2025",
    name: "Himpunan Mahasiswa Teknologi Informasi (HMTI)",
    role: "Organizing Committee – Research, Interest, and Talent Department",
    responsibilities: [
      "Participated in student activities related to information technology.",
      "Developed teamwork, communication, and time management skills.",
      "Served as Head of Internal Competition Committee (May 2024), responsible for planning and executing the event.",
    ],
    skills: [
      "Leadership",
      "Event Management",
      "Teamwork",
      "Communication",
    ],
  },
  {
    period: "2024 – 2025",
    name: "UKM Pendidikan dan Penalaran",
    role: "Organizing Committee",
    responsibilities: [
      "Participated in academic and student development activities.",
      "Coordinated activities and collaborated with team members.",
    ],
    skills: [
      "Coordination",
      "Teamwork",
      "Problem Solving",
      "Leadership",
    ],
  },
];

export default function Organization() {
  return (
    <section
      id="organization"
      className="
        min-h-[88vh]
        pt-20
        pb-10
        px-6
        scroll-mt-20
      "
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16 -mt-10">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Organization
          </h2>

          <div className="section-accent mx-auto mt-4" />

          <p className="text-zinc-400 mt-8 max-w-2xl mx-auto text-lg">
            Organizational experiences that strengthened
            leadership, teamwork, communication, and event
            management skills.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative max-w-5xl mx-auto">

          {/* Vertical Line */}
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

          <div className="space-y-10">

            {organizations.map((org) => (
              <div
                key={org.name}
                className="relative pl-14"
              >
                {/* Timeline Dot */}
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

                {/* Card */}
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
                  {/* Period */}
                  <p className="text-indigo-400 font-medium text-base mb-2">
                    {org.period}
                  </p>

                  {/* Organization Name */}
                  <h3 className="text-2xl font-bold text-white">
                    {org.name}
                  </h3>

                  {/* Role */}
                  <p className="text-lg text-white mt-4 font-medium">
                    {org.role}
                  </p>

                  {/* Responsibilities */}
                  <ul className="mt-5 space-y-3 text-zinc-400 text-sm leading-7">
                    {org.responsibilities.map((item) => (
                      <li key={item}>
                        • {item}
                      </li>
                    ))}
                  </ul>

                  {/* Skills */}
                  <div className="flex flex-wrap gap-2 mt-6">
                    {org.skills.map((skill) => (
                      <span
                        key={skill}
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
                        {skill}
                      </span>
                    ))}
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}