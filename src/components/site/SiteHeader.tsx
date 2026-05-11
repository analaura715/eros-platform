import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import erosLogo from "@/assets/logo.png";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const links = [
    { href: "#inicio", label: "Início" },
    { href: "#segmentos", label: "Segmentos" },
    { href: "#sistema", label: "Sistema" },
    { href: "#duvidas", label: "Dúvidas" },
    { href: "#contato", label: "Contato" },
  ];
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-[rgba(5,10,20,0.25)] backdrop-blur-[10px] shadow-black/10/5 transition-all duration-300">
      <div className="mx-auto max-w-7xl px-6 h-20 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 font-display font-semibold text-lg">
          <img
            src={erosLogo}
            alt="Eros Sistemas"
            className="h-20 w-auto object-contain"
          />
        </Link>
        <nav className="hidden lg:flex items-center gap-8 text-sm">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative font-medium text-white/90 transition duration-300 hover:text-brand hover:opacity-100 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full border border-white/20 bg-[rgba(255,255,255,0.08)] px-5 py-2 text-white/90 transition duration-300 hover:bg-white/15"
          >
            <Link to="/login/funcionario">Área do Funcionário</Link>
          </Button>
          <Button
            asChild
            size="sm"
            className="rounded-full bg-brand px-5 py-2 text-white shadow-[0_20px_70px_-40px_rgba(15,111,255,0.8)] transition duration-300 hover:bg-[#0057D9]"
          >
            <Link to="/login/cliente">Área do Cliente</Link>
          </Button>
        </div>
        <button className="md:hidden p-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X className="size-5 text-white" /> : <Menu className="size-5 text-white" />}
        </button>
      </div>
      {open && (
        <div className="md:hidden border-t border-white/10 bg-[rgba(5,10,20,0.95)] backdrop-blur-[10px]">
          <nav className="px-6 py-4 flex flex-col gap-3 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="relative font-medium text-white/90 transition duration-300 hover:text-brand hover:opacity-100 after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:w-0 after:bg-brand after:transition-all after:duration-300 hover:after:w-full"
              >
                {l.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/20 flex flex-col gap-2">
              <Button
                asChild
                variant="outline"
                size="sm"
                className="rounded-full border border-white/20 bg-[rgba(255,255,255,0.08)] px-5 py-2 text-white/90 transition duration-300 hover:bg-white/15"
              >
                <Link to="/login/funcionario">Área do Funcionário</Link>
              </Button>
              <Button
                asChild
                size="sm"
                className="rounded-full bg-brand px-5 py-2 text-white shadow-[0_20px_70px_-40px_rgba(15,111,255,0.8)] transition duration-300 hover:bg-[#0057D9]"
              >
                <Link to="/login/cliente">Área do Cliente</Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
