
import { SiGithub, SiFiverr } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { ArrowUpRight, MessageCircle } from "lucide-react";

const contacts = [
  {
    name: "GitHub",
    category: "CODE & PROJECTS",
    description:
      "Explore meus repositórios, projetos e minha evolução como desenvolvedor.",
    url: "https://github.com/MeninoOconner",
    icon: SiGithub,
    color: "#FFFFFF",
  },
  {
    name: "LinkedIn",
    category: "PROFESSIONAL NETWORK",
    description:
      "Conheça minha trajetória profissional e acadêmica.",
    url: "https://www.linkedin.com/in/bryan-joab-messias-de-souza-9bb48a302/",
    icon: FaLinkedin,
    color: "#0A66C2",
  },
  {
    name: "Fiverr",
    category: "FREELANCE SERVICES",
    description:
      "Conheça meus serviços e propostas para projetos digitais.",
    url: "https://www.fiverr.com/escanor_sol",
    icon: SiFiverr,
    color: "#1DBF73",
  },
];

export default function Contact() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-slate-950 py-28 px-6"
    >
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase">
            05 // Conexões
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Entre em <span className="text-cyan-400">Contato</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Interessado em conhecer meu trabalho, compartilhar
            ideias ou conversar sobre oportunidades?
            Confira minhas plataformas profissionais.
          </p>

          <div className="w-20 h-[2px] bg-cyan-400 mx-auto mt-6 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>

        <div className="grid md:grid-cols-3 gap-6">

          {contacts.map((contact, index) => {
            const Icon = contact.icon;

            return (
              <a
                key={contact.name}
                href={contact.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-8 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.1)] motion-safe:hover:-translate-y-2 transition-all duration-500"
              >
                <div
                  className="absolute top-0 right-0 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none"
                  style={{ backgroundColor: contact.color }}
                />

                <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-2xl" />

                <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-cyan-400/50 rounded-br-2xl" />

                <div className="relative flex items-center justify-between mb-8">

                  <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-slate-700 bg-slate-950 group-hover:border-cyan-400/50 transition-all duration-300">
                    <Icon
                      size={32}
                      style={{ color: contact.color }}
                      className="motion-safe:group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <span className="text-xs tracking-widest text-slate-500">
                    LINK // 0{index + 1}
                  </span>

                </div>

                <span className="relative text-[10px] tracking-[0.2em] text-cyan-400">
                  {contact.category}
                </span>

                <h3 className="relative text-2xl font-bold text-white mt-3 mb-4">
                  {contact.name}
                </h3>

                <p className="relative text-slate-400 leading-relaxed mb-8">
                  {contact.description}
                </p>

                <div className="relative mt-auto pt-5 border-t border-slate-800 flex items-center justify-between text-cyan-400">

                  <span className="text-sm font-medium">
                    Acessar perfil
                  </span>

                  <ArrowUpRight
                    size={21}
                    className="motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 transition-transform duration-300"
                  />

                </div>

                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee] group-hover:w-full transition-all duration-500" />

              </a>
            );
          })}

        </div>

        <div className="relative overflow-hidden mt-14 p-8 md:p-12 text-center rounded-2xl border border-cyan-500/20 bg-slate-900/50">

          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{
              backgroundImage: `
                linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
                linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)
              `,
              backgroundSize: "35px 35px",
            }}
          />

          <div className="relative">

            <MessageCircle
              size={36}
              className="text-cyan-400 mx-auto mb-5"
            />

            <h3 className="text-3xl font-bold text-white">
              Vamos construir algo incrível.
            </h3>

            <p className="text-slate-400 mt-4 max-w-xl mx-auto leading-relaxed">
              Acredito que grandes projetos começam com boas ideias,
              colaboração e vontade de aprender.
            </p>

            <div className="inline-flex items-center gap-3 mt-7 px-4 py-2 rounded-full border border-cyan-500/20 bg-cyan-500/5">

              <span className="w-2 h-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />

              <span className="text-xs tracking-widest text-cyan-400">
                OPEN TO OPPORTUNITIES
              </span>

            </div>

          </div>
        </div>

        <div className="flex items-center gap-4 mt-14">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-[10px] tracking-[0.3em] text-slate-500">
            CONNECT & CREATE
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>

      </div>
    </section>
  );
}
