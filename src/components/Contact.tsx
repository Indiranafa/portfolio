// src/components/Contact.tsx

const contacts = [
  {
    icon: "📧",
    title: "Email",
    value: "indiranafa24@gmail.com",
    href: "mailto:indiranafa24@gmail.com",
  },
  {
    icon: "💻",
    title: "GitHub",
    value: "@indiranafa",
    href: "https://github.com/indiranafa",
  },
  {
    icon: "💼",
    title: "LinkedIn",
    value: "Indira Nafa Aurah Huda",
    href: "https://www.linkedin.com/in/indira-nafa-aurah-huda",
  },
];

export default function Contact() {
  return (
    <section
      id="contact"
      className="
        min-h-[70vh]
        pt-20
        pb-6
        px-6
        scroll-mt-20
      "
    >
      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-16 -mt-10">
          <h2 className="text-4xl md:text-5xl font-bold gradient-text">
            Contact
          </h2>

          <div className="section-accent mx-auto mt-4" />

          <p className="text-zinc-400 mt-8 max-w-2xl mx-auto text-lg">
            Feel free to reach out for collaboration,
            internship opportunities, or project discussions.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">

          {contacts.map((contact) => (
            <a
              key={contact.title}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="
                bg-zinc-900/60
                border
                border-zinc-800
                rounded-2xl
                p-8
                text-center
                hover:border-indigo-500/40
                hover:-translate-y-2
                transition-all
                duration-300
              "
            >
              <div className="text-5xl mb-5">
                {contact.icon}
              </div>

              <h3 className="text-xl font-bold text-white mb-3">
                {contact.title}
              </h3>

              <p className="text-zinc-400 break-words text-sm">
                {contact.value}
              </p>

              <div className="mt-6 text-indigo-400 text-sm font-medium">
                Connect →
              </div>

            </a>
          ))}

        </div>

        <div className="text-center mt-10">
          <p className="text-zinc-400 text-lg">
            Open to internship opportunities,
            collaborations, and software development projects.
          </p>
        </div>

      </div>
    </section>
  );
}