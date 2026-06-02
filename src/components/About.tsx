// src/components/About.tsx

import Image from "next/image";

export default function About() {
  return (
    <section
      id="about"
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

        {/* Heading */}
        <div className="text-center mb-12 -mt-10">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            About Me
          </h2>

          <div className="section-accent mx-auto mt-4" />
        </div>

        {/* Content */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* Left Side */}
          <div>

            <p className="text-indigo-400 font-medium mb-4">
              Informatics Engineering Student
            </p>

            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6 leading-tight">
              Passionate About Web Development,
              Artificial Intelligence, and IoT
            </h3>

            <p className="text-zinc-400 leading-relaxed mb-5 text-lg">
              I am an Informatics Engineering student at
              Politeknik Negeri Malang with a strong interest
              in Web Development, Artificial Intelligence,
              and Internet of Things.
            </p>

            <p className="text-zinc-400 leading-relaxed text-lg">
              Experienced in developing web applications,
              managing databases, and actively participating
              in student organizations that strengthened
              leadership, teamwork, communication, and
              problem-solving skills.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 mt-10">

              <div>
                <h4 className="text-3xl font-bold text-indigo-400">
                  3+
                </h4>

                <p className="text-zinc-500 text-sm">
                  Projects
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-indigo-400">
                  1
                </h4>

                <p className="text-zinc-500 text-sm">
                  Internship
                </p>
              </div>

              <div>
                <h4 className="text-3xl font-bold text-indigo-400">
                  1
                </h4>

                <p className="text-zinc-500 text-sm">
                  HKI
                </p>
              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:justify-end">

            <div className="relative">

              {/* Glow */}
              <div
                className="
                  absolute
                  -inset-4
                  rounded-3xl
                  bg-gradient-to-r
                  from-indigo-500/20
                  to-purple-500/20
                  blur-2xl
                "
              />

              <Image
                src="/image/Nafa1.jpeg"
                alt="Indira Nafa Aurah Huda"
                width={380}
                height={500}
                priority
                className="
                  relative
                  rounded-3xl
                  border
                  border-white/10
                  object-cover
                  shadow-2xl
                  hover:scale-[1.02]
                  transition-all
                  duration-500
                "
              />

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}