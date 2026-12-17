
import {
  Code2,
  GraduationCap,
  Gamepad2,
  Box,
  Cpu,
} from "lucide-react";

const areas = [
  {
    title: "Desenvolvimento Web",
    description: "Criação de aplicações modernas, responsivas e funcionais.",
    icon: Code2,
  },
  {
    title: "Desenvolvimento de Jogos",
    description: "Criação de experiências interativas utilizando Unity e C#.",
    icon: Gamepad2,
  },
  {
    title: "Modelagem 3D",
    description: "Criação de modelos e recursos digitais utilizando Meshy AI.",
    icon: Box,
  },
  {
    title: "Tecnologia e Inovação",
    description: "Aprendizado contínuo em software, inteligência artificial e segurança.",
    icon: Cpu,
  },
];

export default function About() {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden bg-slate-950 py-28 px-6"
    >
      {/* Iluminação de fundo */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/5 blur-[150px] rounded-full pointer-events-none" />

      {/* Linha superior */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">

        {/* Título da seção */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase">
            01 // Conheça meu perfil
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Sobre <span className="text-cyan-400">mim</span>
          </h2>

          <div className="w-20 h-[2px] bg-cyan-400 mx-auto mt-5 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">

          {/* Apresentação pessoal */}
          <div className="relative p-8 md:p-10 rounded-2xl bg-slate-900/50 border border-slate-800">

            {/* Detalhes geométricos */}
            <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-cyan-400 rounded-tl-2xl" />

            <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-cyan-400 rounded-br-2xl" />

            <span className="text-xs tracking-widest text-cyan-400">
              PERFIL // DEVELOPER
            </span>

            <h3 className="text-3xl font-bold text-white mt-5 mb-6">
              Prazer, sou Bryan!
            </h3>

            <div className="space-y-5 text-slate-400 leading-relaxed">
              <p>
                Sou estudante de Ciência da Computação, apaixonado
                por tecnologia e pelo desenvolvimento de soluções
                digitais.
              </p>

              <p>
                Tenho interesse em desenvolvimento web, programação,
                criação de jogos e modelagem 3D, buscando transformar
                conhecimentos em projetos práticos e experiências
                interativas.
              </p>

              <p>
                Meu objetivo é me tornar um desenvolvedor versátil,
                ampliando meus conhecimentos em desenvolvimento
                full stack, inteligência artificial e segurança
                da informação.
              </p>

              <p>
                Valorizo o aprendizado contínuo, a criatividade,
                o trabalho em equipe e a resolução de problemas.
              </p>
            </div>

            {/* Formação acadêmica */}
            <div className="flex items-center gap-4 mt-8 p-5 rounded-xl border border-cyan-500/20 bg-cyan-500/5">
              <div className="shrink-0 w-12 h-12 flex items-center justify-center rounded-lg bg-cyan-500/10">
                <GraduationCap
                  size={26}
                  className="text-cyan-400"
                />
              </div>

              <div>
                <h4 className="font-semibold text-white">
                  Ciência da Computação
                </h4>

                <p className="text-sm text-slate-400 mt-1">
                  UNISAGRADO — Graduação em andamento
                </p>
              </div>
            </div>
          </div>

          {/* Áreas de atuação */}
          <div className="grid sm:grid-cols-2 gap-5">

            {areas.map((area, index) => {
              const Icon = area.icon;

              return (
                <article
                  key={area.title}
                  className="group relative overflow-hidden p-6 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-cyan-400/50 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(34,211,238,0.08)] transition-all duration-300"
                >
                  {/* Número do card */}
                  <span className="absolute top-4 right-4 text-xs text-slate-600 tracking-widest">
                    0{index + 1}
                  </span>

                  {/* Ícone */}
                  <div className="w-12 h-12 rounded-lg border border-cyan-500/20 bg-cyan-500/5 flex items-center justify-center group-hover:bg-cyan-500/10 group-hover:border-cyan-400/50 transition-all duration-300">
                    <Icon
                      size={24}
                      className="text-cyan-400"
                    />
                  </div>

                  <h3 className="text-lg font-bold text-white mt-5 mb-3">
                    {area.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {area.description}
                  </p>

                  {/* Linha inferior animada */}
                  <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-cyan-400 group-hover:w-full transition-all duration-500" />
                </article>
              );
            })}
          </div>
        </div>

        {/* Rodapé tecnológico da seção */}
        <div className="flex items-center gap-4 mt-14">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-[10px] tracking-[0.3em] text-slate-500">
            CONTINUOUS LEARNING
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>
      </div>
    </section>
  );
}
