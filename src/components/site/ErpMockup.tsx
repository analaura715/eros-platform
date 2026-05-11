import {
  LayoutDashboard, Wallet, Package, Users, FileText, BarChart3,
  ShoppingCart, Receipt, Settings, Search, Bell, Circle,
} from "lucide-react";

export function ErpMockup() {
  const bars = [55, 72, 48, 84, 66, 91, 74, 88, 62, 95, 70, 82];
  const sidebar = [
    { icon: LayoutDashboard, label: "Painel", active: true },
    { icon: Wallet, label: "Financeiro" },
    { icon: ShoppingCart, label: "Vendas" },
    { icon: Package, label: "Estoque" },
    { icon: Users, label: "Clientes" },
    { icon: Receipt, label: "Emissão" },
    { icon: FileText, label: "Relatórios" },
    { icon: Settings, label: "Configurações" },
  ];
  const orders = [
    { n: "#10248", cli: "Indústria Vega", v: "R$ 12.480", st: "Faturado", color: "text-emerald-600 bg-emerald-50" },
    { n: "#10249", cli: "Citrus Norte", v: "R$ 4.190", st: "Em análise", color: "text-amber-700 bg-amber-50" },
    { n: "#10250", cli: "Mercado União", v: "R$ 8.730", st: "Aprovado", color: "text-blue-700 bg-blue-50" },
    { n: "#10251", cli: "Distrib. Sul", v: "R$ 21.560", st: "Faturado", color: "text-emerald-600 bg-emerald-50" },
  ];

  return (
    <div className="relative rounded-2xl border border-border/70 bg-card shadow-elegant overflow-hidden">
      {/* Window chrome */}
      <div className="flex items-center gap-2 px-4 py-2.5 border-b border-border/70 bg-surface">
        <div className="flex gap-1.5">
          <div className="size-3 rounded-full bg-red-400/80" />
          <div className="size-3 rounded-full bg-amber-400/80" />
          <div className="size-3 rounded-full bg-emerald-400/80" />
        </div>
        <div className="ml-3 text-[11px] text-muted-foreground font-medium">Eros ERP — Desktop · v2026.1</div>
        <div className="ml-auto flex items-center gap-2 text-muted-foreground">
          <Search className="size-3.5" />
          <Bell className="size-3.5" />
        </div>
      </div>

      <div className="grid grid-cols-[170px_1fr] h-[440px]">
        {/* Sidebar */}
        <aside className="border-r border-border/70 bg-surface/60 p-3 flex flex-col gap-1">
          <div className="px-2 pb-2 text-[10px] uppercase tracking-widest text-muted-foreground">Eros ERP</div>
          {sidebar.map((s) => (
            <div
              key={s.label}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs ${
                s.active ? "bg-brand/10 text-brand font-medium" : "text-muted-foreground hover:bg-accent"
              }`}
            >
              <s.icon className="size-3.5" />
              {s.label}
            </div>
          ))}
          <div className="mt-auto rounded-md bg-accent/60 p-2 text-[10px] text-accent-foreground">
            <div className="flex items-center gap-1.5"><Circle className="size-2 fill-emerald-500 text-emerald-500" /> Conectado</div>
            <div className="text-muted-foreground mt-0.5">Servidor local · 99.9%</div>
          </div>
        </aside>

        {/* Main */}
        <main className="p-4 overflow-hidden bg-background">
          <div className="flex items-center justify-between mb-3">
            <div>
              <div className="text-[11px] text-muted-foreground">Painel operacional</div>
              <div className="font-display font-semibold text-foreground">Resumo do dia</div>
            </div>
            <div className="text-[10px] text-muted-foreground">Quinta · 08/05/2026</div>
          </div>

          {/* KPIs */}
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { l: "Receita", v: "R$ 184.2k", d: "+9.4%" },
              { l: "Pedidos", v: "248", d: "+12" },
              { l: "Estoque", v: "3.412", d: "OK" },
              { l: "A receber", v: "R$ 62k", d: "5 hoje" },
            ].map((k) => (
              <div key={k.l} className="rounded-lg border border-border/70 bg-card p-2.5">
                <div className="text-[10px] text-muted-foreground">{k.l}</div>
                <div className="text-sm font-semibold text-foreground">{k.v}</div>
                <div className="text-[10px] text-emerald-600">{k.d}</div>
              </div>
            ))}
          </div>

          {/* Chart + side */}
          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="col-span-2 rounded-lg border border-border/70 bg-card p-3">
              <div className="flex items-center justify-between mb-2">
                <div className="text-xs font-medium">Faturamento mensal</div>
                <BarChart3 className="size-3.5 text-muted-foreground" />
              </div>
              <div className="flex items-end gap-1.5 h-20">
                {bars.map((h, i) => (
                  <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/30 to-brand"
                    style={{ height: `${h}%` }} />
                ))}
              </div>
            </div>
            <div className="rounded-lg border border-border/70 bg-card p-3">
              <div className="text-xs font-medium mb-2">Estoque crítico</div>
              <ul className="space-y-1.5 text-[10px]">
                {["Filtro 3/4", "Cabo 2.5mm", "Mola Inox", "Bico injetor"].map((p) => (
                  <li key={p} className="flex items-center justify-between">
                    <span className="text-foreground">{p}</span>
                    <span className="text-amber-600 bg-amber-50 px-1.5 rounded">baixo</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Orders table */}
          <div className="rounded-lg border border-border/70 bg-card">
            <div className="px-3 py-2 border-b border-border/70 text-xs font-medium flex items-center justify-between">
              Pedidos recentes
              <span className="text-[10px] text-muted-foreground">4 de 248</span>
            </div>
            <table className="w-full text-[10px]">
              <thead className="text-muted-foreground">
                <tr className="text-left">
                  <th className="px-3 py-1.5 font-normal">Nº</th>
                  <th className="px-3 py-1.5 font-normal">Cliente</th>
                  <th className="px-3 py-1.5 font-normal">Valor</th>
                  <th className="px-3 py-1.5 font-normal">Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr key={o.n} className="border-t border-border/60">
                    <td className="px-3 py-1.5 font-mono text-foreground">{o.n}</td>
                    <td className="px-3 py-1.5 text-foreground">{o.cli}</td>
                    <td className="px-3 py-1.5 text-foreground">{o.v}</td>
                    <td className="px-3 py-1.5">
                      <span className={`px-1.5 py-0.5 rounded ${o.color}`}>{o.st}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
