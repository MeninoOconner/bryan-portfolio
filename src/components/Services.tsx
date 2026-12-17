
import {
  Monitor,
  Gamepad2,
  Box,
  Bot,
  ArrowUpRight,
  Check,
  MessageCircle,
} from "lucide-react";

const services = [
  {
    title: "Desenvolvimento Web",
    category: "WEB DEVELOPMENT",
    icon: Monitor,
    description:
      "Desenvolvimento de sites modernos, responsivos e personalizados, com foco em funcionalidade e experiência do usuário.",
    features: [
      "Sites institucionais",
      "Portfólios profissionais",
      "Landing pages",
      "Interfaces responsivas",
      "Aplicações web",
    ],
  },
  {
    title: "Desenvolvimento de Jogos",
    category: "GAME DEVELOPMENT",
    icon: Gamepad2,
    description:
      "Criação de jogos, protótipos e experiências interativas, transformando ideias em projetos digitais.",
    features: [
      "Jogos 2D",
      "Desenvolvimento com Unity",
      "Programação em C#",
      "Mecânicas de jogos",
      "Experiências interativas",
    ],
  },
  {
    title: "Modelagem 3D",
    category: "3D & DIGITAL ART",
    icon: Box,
    description:
      "Criação de modelos tridimensionais com auxílio de inteligência artificial generativa para diferentes projetos digitais.",
    features: [
      "Personagens 3D",
      "Criaturas e animais",
      "Objetos personalizados",
      "Conceitos para jogos",
      "Modelagem com Meshy AI",
    ],
  },
  {
    title: "Discord e Bots",
    category: "DISCORD DEVELOPMENT",
    icon: Bot,
    description:
      "Desenvolvimento e configuração de servidores Discord personalizados, com automações e ferramentas para comunidades.",
    features: [
      "Criação de servidores",
      "Desenvolvimento de bots",
      "Sistemas de tickets",
      "Cargos e permissões",
      "Comandos personalizados",
    ],
  },
];

export default function Services() {
  return (
    <section
      id="servicos"
      className="relative overflow-hidden bg-slate-950 py-28 px-6"
    >
      {/* Iluminação de fundo */}
      <div className="absolute top-1/3 right-0 w-96 h-96 rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />

      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-cyan-500/5 blur-[150px] pointer-events-none" />

      {/* Linha superior */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent" />

      <div className="relative max-w-7xl mx-auto">

        {/* Título da seção */}
        <div className="text-center mb-16">
          <span className="text-cyan-400 text-xs font-semibold tracking-[0.3em] uppercase">
            04 // Soluções digitais
          </span>

          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Meus <span className="text-cyan-400">Serviços</span>
          </h2>

          <p className="text-slate-400 mt-5 max-w-2xl mx-auto leading-relaxed">
            Transformo ideias em soluções digitais, combinando
            programação, criatividade e tecnologia para desenvolver
            projetos personalizados.
          </p>

          <div className="w-20 h-[2px] bg-cyan-400 mx-auto mt-6 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
        </div>

        {/* Cards dos serviços */}
        <div className="grid md:grid-cols-2 gap-8">

          {services.map((service, index) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-7 md:p-9 hover:border-cyan-400/50 hover:shadow-[0_0_35px_rgba(34,211,238,0.1)] motion-safe:hover:-translate-y-2 transition-all duration-500"
              >
                {/* Iluminação interna */}
                <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-cyan-500/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                {/* Detalhes geométricos */}
                <div className="absolute top-0 left-0 w-7 h-7 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-2xl" />

                <div className="absolute bottom-0 right-0 w-7 h-7 border-b-2 border-r-2 border-cyan-400/50 rounded-br-2xl" />

                {/* Cabeçalho */}
                <div className="relative flex items-start justify-between mb-7">

                  <div className="w-16 h-16 flex items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/5 group-hover:bg-cyan-500/10 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all duration-300">
                    <Icon
                      size={32}
                      className="text-cyan-400 motion-safe:group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>

                  <span className="text-xs tracking-widest text-slate-500">
                    SERVICE // 0{index + 1}
                  </span>

                </div>

                {/* Categoria */}
                <span className="relative text-[10px] font-semibold tracking-[0.2em] text-cyan-400">
                  {service.category}
                </span>

                {/* Nome do serviço */}
                <h3 className="relative text-2xl font-bold text-white mt-3 mb-4 group-hover:text-cyan-300 transition-colors">
                  {service.title}
                </h3>

                {/* Descrição */}
                <p className="relative text-slate-400 leading-relaxed mb-7">
                  {service.description}
                </p>

                {/* Recursos oferecidos */}
                <div className="relative space-y-4 mb-8">

                  {service.features.map((feature) => (
                    <div
                      key={feature}
                      className="flex items-center gap-3"
                    >
                      <div className="shrink-0 w-6 h-6 flex items-center justify-center rounded-md border border-cyan-500/20 bg-cyan-500/5">
                        <Check
                          size={14}
                          className="text-cyan-400"
                        />
                      </div>

                      <span className="text-sm text-slate-300">
                        {feature}
                      </span>
                    </div>
                  ))}

                </div>

                {/* Botão */}
                <div className="relative mt-auto pt-6 border-t border-slate-800">

                  <a
                    href="#contato"
                    className="group/button flex items-center justify-between gap-3 w-full px-5 py-4 rounded-lg border border-cyan-500/30 bg-cyan-500/5 text-cyan-400 font-medium hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(34,211,238,0.2)] transition-all duration-300"
                  >
                    Solicitar projeto

                    <ArrowUpRight
                      size={20}
                      className="motion-safe:group-hover/button:translate-x-1 motion-safe:group-hover/button:-translate-y-1 transition-transform"
                    />
                  </a>

                </div>

                {/* Linha inferior animada */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 shadow-[0_0_15px_#22d3ee] group-hover:w-full transition-all duration-500" />

              </article>
            );
          })}

        </div>

        {/* Chamada para contato */}
        <div className="relative overflow-hidden mt-14 p-8 md:p-12 rounded-2xl border border-cyan-500/20 bg-slate-900/50">

          {/* Grade tecnológica */}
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

          <div className="absolute right-0 top-0 w-64 h-64 rounded-full bg-cyan-500/10 blur-[100px] pointer-events-none" />

          <div className="relative flex flex-col lg:flex-row items-center justify-between gap-8">

            <div className="text-center lg:text-left">

              <div className="inline-flex items-center gap-3 mb-4">
                <span className="w-2 h-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />

                <span className="text-xs tracking-widest text-cyan-400">
                  LET'S BUILD SOMETHING
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold text-white">
                Tem uma ideia em mente?
              </h3>

              <p className="text-slate-400 mt-4 max-w-xl leading-relaxed">
                Vamos conversar sobre seu projeto e explorar
                como podemos transformar sua ideia em realidade.
              </p>

            </div>

            <a
              href="#contato"
              className="group flex shrink-0 items-center justify-center gap-3 px-7 py-4 rounded-lg bg-cyan-400 text-slate-950 font-semibold hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)] transition-all duration-300"
            >
              <MessageCircle size={21} />

              Vamos conversar

              <ArrowUpRight
                size={19}
                className="motion-safe:group-hover:translate-x-1 motion-safe:group-hover:-translate-y-1 transition-transform"
              />
            </a>

          </div>
        </div>

        {/* Rodapé tecnológico da seção */}
        <div className="flex items-center gap-4 mt-14">
          <div className="h-px flex-1 bg-slate-800" />

          <span className="text-[10px] tracking-[0.3em] text-slate-500">
            BUILDING DIGITAL SOLUTIONS
          </span>

          <div className="h-px flex-1 bg-slate-800" />
        </div>

      </div>
    </section>
  );
}
