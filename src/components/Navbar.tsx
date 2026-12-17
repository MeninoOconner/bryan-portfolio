
import { useEffect, useState } from "react";
import { Menu, X, Code2, ArrowUpRight } from "lucide-react";

const links = [
  { name: "Início", id: "inicio" },
  { name: "Sobre", id: "sobre" },
  { name: "Projetos", id: "projetos" },
  { name: "Habilidades", id: "habilidades" },
  { name: "Serviços", id: "servicos" },
  { name: "Contato", id: "contato" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function handleScroll() {
      setScrolled(window.scrollY > 30);

      let current = "inicio";

      for (const link of links) {
        const section = document.getElementById(link.id);

        if (section && section.getBoundingClientRect().top <= 150) {
          current = link.id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 10
      ) {
        current = "contato";
      }

      setActiveSection(current);
    }

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-950/95 backdrop-blur-xl shadow-lg"
          : "bg-slate-950/60 backdrop-blur-md"
      }`}
    >
      {/* Linha tecnológica inferior */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <nav className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

        {/* Logo */}
        <a
          href="#inicio"
          onClick={() => setMenuOpen(false)}
          className="group flex items-center gap-3"
        >
          <div className="w-10 h-10 flex items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/5 group-hover:border-cyan-400 group-hover:shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all duration-300">
            <Code2 size={23} className="text-cyan-400" />
          </div>

          <div>
            <span className="text-xl font-bold tracking-wider text-white">
              BJ<span className="text-cyan-400">.DEV</span>
            </span>

            <span className="block text-[9px] tracking-[0.25em] text-slate-500">
              PORTFOLIO
            </span>
          </div>
        </a>

        {/* Menu desktop */}
        <div className="hidden lg:flex items-center gap-7">
          {links
            .filter((link) => link.id !== "contato")
            .map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={
                  activeSection === link.id ? "location" : undefined
                }
                className={`relative py-3 text-sm font-medium transition-colors duration-300 group ${
                  activeSection === link.id
                    ? "text-cyan-400"
                    : "text-slate-400 hover:text-cyan-300"
                }`}
              >
                {link.name}

                <span
                  className={`absolute bottom-0 left-0 h-[2px] bg-cyan-400 shadow-[0_0_10px_rgba(34,211,238,0.7)] transition-all duration-300 ${
                    activeSection === link.id
                      ? "w-full"
                      : "w-0 group-hover:w-full"
                  }`}
                />
              </a>
            ))}
        </div>

        {/* Botão de contato desktop */}
        <a
          href="#contato"
          className="hidden lg:flex items-center gap-2 px-5 py-3 text-sm font-semibold text-cyan-400 border border-cyan-500/40 rounded-lg bg-cyan-500/5 hover:bg-cyan-400 hover:text-slate-950 hover:shadow-[0_0_25px_rgba(34,211,238,0.25)] transition-all duration-300"
        >
          Contato
          <ArrowUpRight size={17} />
        </a>

        {/* Botão mobile */}
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="flex lg:hidden items-center justify-center w-11 h-11 rounded-lg border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/10 transition-colors"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {/* Menu mobile */}
      {menuOpen && (
        <div
          id="mobile-menu"
          className="lg:hidden bg-slate-950/95 backdrop-blur-xl border-t border-slate-800 px-6 py-5"
        >
          <div className="flex flex-col gap-2">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                aria-current={
                  activeSection === link.id ? "location" : undefined
                }
                className={`flex items-center justify-between px-4 py-4 rounded-lg border transition-all duration-300 ${
                  activeSection === link.id
                    ? "text-cyan-400 bg-cyan-500/10 border-cyan-500/30"
                    : "text-slate-300 border-transparent hover:bg-slate-900"
                }`}
              >
                {link.name}

                {activeSection === link.id && (
                  <span className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_10px_#22d3ee]" />
                )}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
