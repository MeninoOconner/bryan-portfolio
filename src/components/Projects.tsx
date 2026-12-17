
import { Code2, ExternalLink, ArrowUpRight } from "lucide-react";

const base = import.meta.env.BASE_URL;

const projects = [
  {
    title: "MlbbDle",
    category: "Desenvolvimento Web",
    description:
      "Jogo inspirado no conceito de Loldle, com desafios e diferentes modos de jogo baseados em Mobile Legends.",
    image: `${base}projects/mlbbdle.png`,
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    github: "",
    demo: "",
  },
  {
    title: "Jogo 2D de Plataforma",
    category: "Desenvolvimento de Jogos",
    description:
      "Jogo de plataforma desenvolvido na Unity, com moedas, obstáculos, inimigos, animações, sistema de vidas e condições de vitória.",
    image: `${base}projects/plataforma2d.png`,
    technologies: ["Unity", "C#"],
    github: "",
    demo: "",
  },
  {
    title: "Museu Histórico em Realidade Virtual",
    category: "Realidade Virtual",
    description:
      "Projeto acadêmico que combina tecnologia, educação e história em uma experiência imersiva e interativa.",
    image: `${base}projects/museu.png`,
    technologies: ["Unity", "C#", "Realidade Virtual"],
    github: "",
    demo: "",
  },
  {
    title: "Modelagem 3D",
    category: "Modelagem 3D",
    description:
      "Criação de modelos tridimensionais utilizando inteligência artificial generativa, explorando conceitos visuais e recursos para projetos digitais.",
    image: `${base}projects/modelagem3d.png`,
    technologies: ["Meshy AI", "Modelagem 3D"],
    github: "",
    demo: "",
  },
];

export default function Projects() {
  return (
    <section
      id="projetos"
      className="relative overflow-hidden bg-slate-950 py-28 px-6"
    >
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">

        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase">
            02 // Portfólio
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Meus <span className="text-cyan-400">Projetos</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Conheça alguns dos projetos que desenvolvi durante
            minha jornada na tecnologia, explorando diferentes
            ferramentas, linguagens e experiências digitais.
          </p>

          <div className="w-20 h-[2px] bg-cyan-400 mx-auto mt-6 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project, index) => (
            <article
              key={project.title}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.1)] motion-safe:hover:-translate-y-2 transition-all duration-500"
            >
              <div className="relative h-64 overflow-hidden bg-slate-900">

                <img
                  src={project.image}
                  alt={`Imagem do projeto ${project.title}`}
                  loading="lazy"
                  className="w-full h-full object-cover motion-safe:group-hover:scale-110 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/20 pointer-events-none" />

                <div className="absolute top-4 left-4 px-3 py-2 rounded-md border border-cyan-400/30 bg-slate-950/80 backdrop-blur-md">
                  <span className="text-xs text-cyan-400 tracking-widest">
                    PROJECT // 0{index + 1}
                  </span>
                </div>

                <div className="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-lg border border-cyan-400/30 bg-slate-950/80 backdrop-blur-md text-cyan-400 group-hover:bg-cyan-400 group-hover:text-slate-950 transition-all duration-300">
                  <ArrowUpRight size={20} />
                </div>

                <span className="absolute bottom-4 left-5 text-xs font-semibold tracking-widest uppercase text-cyan-300">
                  {project.category}
                </span>
              </div>

              <div className="flex flex-col flex-1 p-7">

                <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-cyan-300 transition-colors duration-300">
                  {project.title}
                </h3>

                <p className="text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="px-3 py-2 rounded-md text-xs text-cyan-300 border border-cyan-500/20 bg-cyan-500/5"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-5 border-t border-slate-800 flex flex-wrap items-center gap-5">

                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors"
                    >
                      <Code2 size={18} />
                      Código-fonte
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-slate-300 hover:text-cyan-400 transition-colors"
                    >
                      <ExternalLink size={18} />
                      Visualizar projeto
                    </a>
                  )}

                  {!project.github && !project.demo && (
                    <span className="flex items-center gap-2 text-xs text-slate-500 tracking-wider">
                      <span className="w-2 h-2 rounded-full bg-cyan-400/70" />
                      PROJETO DE PORTFÓLIO
                    </span>
                  )}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400 shadow-[0_0_15px_#22d3ee] group-hover:w-full transition-all duration-500" />

            </article>
          ))}
        </div>

        <div className="flex justify-center mt-14">
          <a
            href="https://github.com/MeninoOconner"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 px-7 py-4 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300"
          >
            <Code2 size={20} />

            Mais projetos no GitHub

            <ArrowUpRight
              size={18}
              className="motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 transition-transform"
            />
          </a>
        </div>

        <div className="flex items-center gap-4 mt-14">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-[10px] tracking-[0.3em] text-slate-500">
            IDEAS INTO REALITY
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>

      </div>
    </section>
  );
}
