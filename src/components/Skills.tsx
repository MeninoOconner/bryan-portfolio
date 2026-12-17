
import {
  SiReact,
  SiTypescript,
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiPython,
  SiUnity,
  SiGit,
  SiGithub,
} from "react-icons/si";

import { FaCode, FaCube } from "react-icons/fa";

const categories = [
  {
    title: "Desenvolvimento Web",
    subtitle: "FRONT-END",
    skills: [
      { name: "React", icon: SiReact, color: "#61DAFB" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS", icon: SiCss, color: "#663399" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
    ],
  },
  {
    title: "Programação e Jogos",
    subtitle: "SOFTWARE & GAMES",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "C#", icon: FaCode, color: "#A855F7" },
      { name: "Unity", icon: SiUnity, color: "#FFFFFF" },
    ],
  },
  {
    title: "Ferramentas e Criação",
    subtitle: "TOOLS & DESIGN",
    skills: [
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Meshy AI", icon: FaCube, color: "#22D3EE" },
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="habilidades"
      className="relative overflow-hidden bg-slate-950 py-28 px-6"
    >
      {/* Iluminação de fundo */}
      <div className="absolute top-1/3 left-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />

      {/* Linha superior */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">

        {/* Título */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase">
            03 // Conhecimentos técnicos
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Minhas <span className="text-cyan-400">Habilidades</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Tecnologias, linguagens e ferramentas que utilizo
            no desenvolvimento dos meus projetos e na minha
            evolução profissional.
          </p>

          <div className="w-20 h-[2px] bg-cyan-400 mx-auto mt-6 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>

        {/* Categorias */}
        <div className="space-y-8">

          {categories.map((category, index) => (
            <div
              key={category.title}
              className="relative rounded-2xl border border-slate-800 bg-slate-900/30 p-6 md:p-8"
            >
              {/* Detalhes geométricos */}
              <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-cyan-400/70 rounded-tl-2xl" />

              <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-cyan-400/70 rounded-br-2xl" />

              {/* Cabeçalho da categoria */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-7">

                <div className="flex items-center gap-4">

                  <div className="w-11 h-11 flex items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 font-bold">
                    0{index + 1}
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-white">
                      {category.title}
                    </h3>

                    <span className="text-[10px] tracking-[0.2em] text-cyan-400/70">
                      {category.subtitle}
                    </span>
                  </div>
                </div>

                <span className="text-xs text-slate-500 tracking-widest">
                  {category.skills.length} TECNOLOGIAS
                </span>

              </div>

              {/* Cards das habilidades */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">

                {category.skills.map((skill) => {
                  const Icon = skill.icon;

                  return (
                    <article
                      key={skill.name}
                      className="group relative overflow-hidden min-h-[145px] flex flex-col items-center justify-center p-5 rounded-xl border border-slate-800 bg-slate-950/60 hover:border-cyan-400/50 hover:bg-slate-900 motion-safe:hover:-translate-y-2 hover:shadow-[0_0_25px_rgba(34,211,238,0.1)] transition-all duration-300"
                    >
                      {/* Iluminação */}
                      <div
                        className="absolute w-20 h-20 rounded-full blur-2xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                        style={{
                          backgroundColor: skill.color,
                        }}
                      />

                      {/* Ícone */}
                      <Icon
                        size={42}
                        style={{ color: skill.color }}
                        className="relative motion-safe:group-hover:scale-110 transition-transform duration-300"
                      />

                      {/* Nome */}
                      <span className="relative text-sm text-center font-medium text-slate-300 group-hover:text-white mt-4 transition-colors">
                        {skill.name}
                      </span>

                      {/* Linha inferior */}
                      <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 shadow-[0_0_10px_#22d3ee] group-hover:w-full transition-all duration-500" />

                    </article>
                  );
                })}

              </div>
            </div>
          ))}

        </div>

        {/* Aprendizado contínuo */}
        <div className="mt-12 p-6 rounded-xl border border-cyan-500/20 bg-cyan-500/5 text-center">

          <div className="inline-flex items-center gap-3 mb-3">
            <span className="w-2 h-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />

            <span className="text-xs tracking-widest text-cyan-400">
              CONTINUOUS LEARNING
            </span>
          </div>

          <h3 className="text-xl font-semibold text-white">
            Sempre evoluindo
          </h3>

          <p className="text-sm text-slate-400 mt-3 max-w-xl mx-auto leading-relaxed">
            Atualmente, busco ampliar meus conhecimentos em
            desenvolvimento Full Stack, inteligência artificial
            e segurança da informação.
          </p>

        </div>

        {/* Rodapé tecnológico */}
        <div className="flex items-center gap-4 mt-14">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-[10px] tracking-[0.3em] text-slate-500">
            KNOWLEDGE IN PROGRESS
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>

      </div>
    </section>
  );
}
