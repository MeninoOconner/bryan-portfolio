
import { SiGithub, SiFiverr } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import { Code2, ArrowUp } from "lucide-react";

const links = [
  {
    name: "GitHub",
    url: "https://github.com/MeninoOconner",
    icon: SiGithub,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/bryan-joab-messias-de-souza-9bb48a302/",
    icon: FaLinkedin,
  },
  {
    name: "Fiverr",
    url: "https://www.fiverr.com/escanor_sol",
    icon: SiFiverr,
  },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-slate-950 px-6 pt-12 pb-6">

      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

      <div className="max-w-7xl mx-auto">

        <div className="flex flex-col md:flex-row items-center justify-between gap-8">

          <a
            href="#inicio"
            className="group flex items-center gap-3"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/5 group-hover:border-cyan-400 transition-colors">
              <Code2 size={25} className="text-cyan-400" />
            </div>

            <div>
              <span className="text-xl font-bold tracking-wider text-white">
                BJ<span className="text-cyan-400">.DEV</span>
              </span>

              <span className="block text-[10px] tracking-[0.25em] text-slate-500">
                PORTFOLIO
              </span>
            </div>
          </a>

          <div className="flex items-center gap-4">

            {links.map((link) => {
              const Icon = link.icon;

              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  title={link.name}
                  className="w-11 h-11 flex items-center justify-center rounded-lg border border-slate-800 bg-slate-900/50 text-slate-400 hover:text-cyan-400 hover:border-cyan-400/50 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300"
                >
                  <Icon size={21} />
                </a>
              );
            })}

          </div>

          <a
            href="#inicio"
            className="group flex items-center gap-3 px-5 py-3 rounded-lg border border-cyan-500/20 text-cyan-400 hover:border-cyan-400 hover:bg-cyan-500/10 transition-all duration-300"
          >
            <span className="text-sm">
              Voltar ao topo
            </span>

            <ArrowUp
              size={18}
              className="motion-safe:group-hover:-translate-y-1 transition-transform"
            />
          </a>

        </div>

        <div className="h-px bg-slate-800 my-9" />

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">

          <p className="text-slate-500 text-xs text-center">
            © {new Date().getFullYear()} Bryan Joab.
            Todos os direitos reservados.
          </p>

          <div className="flex items-center gap-2">

            <span className="w-2 h-2 rounded-full bg-cyan-400 motion-safe:animate-pulse" />

            <span className="text-[10px] tracking-widest text-cyan-400">
              SYSTEM ONLINE
            </span>

          </div>

          <p className="text-xs text-slate-500">
            Desenvolvido com React e TypeScript.
          </p>

        </div>
      </div>
    </footer>
  );
}
