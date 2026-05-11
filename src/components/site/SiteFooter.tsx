export function SiteFooter() {
  return (
    <footer className="relative border-t border-white/10 bg-[#071120]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className="absolute -top-40 -right-40 w-80 h-80 bg-brand/20 rounded-full blur-[80px]"
          style={{ opacity: 0.12 }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          <div>
            <p className="text-sm text-white/80 leading-relaxed">
              Tecnologia empresarial para comércio, indústria e citricultura, com foco em gestão, suporte e evolução operacional.
            </p>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Segmentos</h4>
            <ul className="space-y-2">
              {["Comércio", "Indústria", "Citricultura"].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-brand transition duration-300 relative group text-sm"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Plataforma</h4>
            <ul className="space-y-2">
              {[
                "Painel do cliente",
                "Área do funcionário",
                "Chamados",
                "Integrações",
              ].map((item) => (
                <li key={item}>
                  <a
                    href="#"
                    className="text-white/70 hover:text-brand transition duration-300 relative group text-sm"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand group-hover:w-full transition-all duration-300" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-white mb-3 text-sm">Legal</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/policies"
                  className="text-white/70 hover:text-brand transition duration-300 relative group text-sm"
                >
                  Políticas e Privacidade
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-brand group-hover:w-full transition-all duration-300" />
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6">
          <p className="text-center text-xs text-white/60">
            © 2026 Eros Sistemas — Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}

