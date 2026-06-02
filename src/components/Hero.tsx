// src/components/Hero.tsx

"use client";

import { TypeAnimation } from "react-type-animation";

export default function Hero() {
  return (
    <section
      id="home"
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        pt-20
        pb-16
        relative
        overflow-hidden
      "
    >
      {/* Background Glow */}
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-indigo-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/15 rounded-full blur-[120px]" />
      </div>

      <div className="relative max-w-4xl mx-auto text-center">

        {/* Greeting */}
        <p className="font-mono text-sm text-indigo-400 mb-2">
          Hello, I'm
        </p>

        {/* Name */}
        <h1 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
          Indira Nafa Aurah Huda
        </h1>

        {/* Animated Role */}
        <TypeAnimation
          sequence={[
            "Informatics Engineering Student",
            2000,
            "Full Stack Developer",
            2000,
            "AI Enthusiast",
            2000,
            "IoT Enthusiast",
            2000,
          ]}
          speed={50}
          repeat={Infinity}
          className="
            block
            text-xl
            md:text-2xl
            text-zinc-300
            font-medium
            mb-6
            min-h-[40px]
          "
        />

        {/* Description */}
        <p
          className="
            text-zinc-400
            max-w-2xl
            mx-auto
            leading-relaxed
            text-lg
            mb-10
          "
        >
          Passionate about Web Development, Artificial Intelligence,
          and Internet of Things. Experienced in developing web and
          mobile applications through academic projects, internships,
          and collaborative software development activities.
        </p>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="#contact"
            className="
              px-6
              py-3
              bg-indigo-600
              hover:bg-indigo-500
              rounded-xl
              text-sm
              font-medium
              transition-all
              hover:scale-105
            "
          >
            Contact Me
          </a>

          <a
            href="/file/CV_INDIRA NAFA AURAH HUDA.pdf"
            download
            className="
              px-6
              py-3
              border
              border-white/10
              hover:border-indigo-500/50
              rounded-xl
              text-sm
              font-medium
              transition-all
              hover:scale-105
            "
          >
            Download CV
          </a>
        </div>

      </div>
    </section>
  );
}