
import { useState } from "react";
import type { MouseEvent } from "react";
import { ArrowRight, Code2, ChevronDown } from "lucide-react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({
    x: 50,
    y: 50,
  });

  function handleMouseMove(event: MouseEvent<HTMLElement>) {
    const rect = event.currentTarget.getBoundingClientRect();

    setMousePosition({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
    });
  }

  return (
    <section
      id="inicio"
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center overflow-hidden bg-slate-950 px-6 pt-28 pb-24"
    >
      {/* Grade tecnológica */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34,211,238,0.12) 1px, transparent 1px),
            linear-gradient(90deg, rgba(34,211,238,0.12) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Brilho que acompanha o mouse */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(
            600px circle at ${mousePosition.x}% ${mousePosition.y}%,
            rgba(6,182,212,0.12),
            transparent 70%
          )`,
        }}
      />

      {/* Iluminação de fundo */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-cyan-500/10 blur-[150px] rounded-full pointer-events-none" />

      {/* Conteúdo principal */}
      <div className="relative z-10 max-w-7xl mx-auto w-full grid lg:grid-cols-2 items-center gap-16">

        {/* Apresentação */}
        <div className="hero-enter">

          <div className="inline-flex items-center gap-3 px-4 py-2 border border-cyan-500/30 bg-cyan-500/5 rounded-full mb-8">
            <span className="w-2 h-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />

            <span className="text-cyan-400 text-xs tracking-widest uppercase">
              Desenvolvedor em formação
            </span>
          </div>

          <p className="text-slate-400 text-lg mb-3">
            Olá, eu sou
          </p>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white">
            Bryan
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 to-cyan-600">
              Joab.
            </span>
          </h1>

          <h2 className="text-xl md:text-2xl font-medium text-slate-300 mt-6">
            Transformando ideias em experiências digitais.
          </h2>

          <p className="text-slate-400 leading-relaxed max-w-xl mt-5">
            Estudante de Ciência da Computação, apaixonado por
            tecnologia, desenvolvimento de software, jogos e
            modelagem 3D. Busco criar soluções funcionais,
            criativas e inovadoras.
          </p>

          {/* Áreas de atuação */}
          <div className="flex flex-wrap gap-3 mt-7">
            {["Desenvolvimento Web", "Games", "Modelagem 3D"].map(
              (item) => (
                <span
                  key={item}
                  className="text-xs text-cyan-300 bg-cyan-500/5 border border-cyan-500/20 rounded-md px-3 py-2"
                >
                  {item}
                </span>
              )
            )}
          </div>

          {/* Botões */}
          <div className="flex flex-wrap gap-4 mt-9">
            <a
              href="#projetos"
              className="group flex items-center justify-center gap-3 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold px-6 py-4 rounded-lg transition-all duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.3)]"
            >
              Meus projetos

              <ArrowRight
                size={19}
                className="group-hover:translate-x-1 transition-transform"
              />
            </a>

            <a
              href="#contato"
              className="flex items-center justify-center gap-3 border border-slate-700 hover:border-cyan-400 text-slate-200 hover:text-cyan-400 px-6 py-4 rounded-lg transition-all duration-300"
            >
              Entrar em contato
            </a>
          </div>
        </div>

        {/* Elemento visual Hextech */}
        <div
          aria-hidden="true"
          className="relative hidden lg:flex items-center justify-center h-[450px]"
        >
          <div className="absolute w-80 h-80 rounded-full bg-cyan-500/10 blur-3xl" />

          <div className="absolute w-[420px] h-[420px] hextech-spin">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <polygon
                points="200,15 360,108 360,292 200,385 40,292 40,108"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1"
                opacity="0.4"
                strokeDasharray="12 8"
              />

              <circle
                cx="200"
                cy="200"
                r="170"
                fill="none"
                stroke="#22d3ee"
                strokeWidth="1"
                opacity="0.2"
              />
            </svg>
          </div>

          <div className="absolute w-[330px] h-[330px] hextech-reverse">
            <svg viewBox="0 0 400 400" className="w-full h-full">
              <polygon
                points="200,15 360,108 360,292 200,385 40,292 40,108"
                fill="rgba(6,182,212,0.03)"
                stroke="#22d3ee"
                strokeWidth="2"
                opacity="0.5"
              />
            </svg>
          </div>

          {/* Centro */}
          <div className="relative w-48 h-48 flex flex-col items-center justify-center rounded-full border border-cyan-400/30 bg-slate-950/80 shadow-[0_0_60px_rgba(34,211,238,0.15)]">
            <Code2 size={30} className="text-cyan-400 mb-2" />

            <span className="text-6xl font-bold text-cyan-300">
              BJ
            </span>

            <span className="text-[10px] tracking-[0.3em] text-slate-400 mt-3">
              DEVELOPER
            </span>
          </div>

          <div className="absolute top-4 right-0 text-xs tracking-widest text-cyan-400/60">
            SYSTEM ONLINE
          </div>

          <div className="absolute bottom-4 left-0 text-xs tracking-widest text-slate-500">
            PORTFOLIO // 2026
          </div>
        </div>
      </div>

      {/* Indicador de rolagem */}
      <a
        href="#sobre"
        aria-label="Ir para a seção Sobre"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-slate-500 hover:text-cyan-400 transition-colors motion-safe:animate-bounce"
      >
        <ChevronDown size={26} />
      </a>

      {/* Animações */}
      <style>{`
        @keyframes heroEnter {
          from {
            opacity: 0;
            transform: translateY(25px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes hextechSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        .hero-enter {
          animation: heroEnter 0.9s ease-out both;
        }

        .hextech-spin {
          animation: hextechSpin 40s linear infinite;
        }

        .hextech-reverse {
          animation: hextechSpin 30s linear infinite reverse;
        }

        @media (prefers-reduced-motion: reduce) {
          .hero-enter,
          .hextech-spin,
          .hextech-reverse {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
