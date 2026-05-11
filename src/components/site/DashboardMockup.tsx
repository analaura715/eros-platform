import { Activity, TrendingUp, Users, DollarSign } from "lucide-react";

export function DashboardMockup() {
  const bars = [40, 65, 45, 80, 55, 90, 70, 95, 75, 88, 60, 92];
  return (
    <div className="relative rounded-2xl border border-border/60 bg-surface/80 backdrop-blur-xl p-4 shadow-elegant overflow-hidden">
      <div className="flex items-center gap-1.5 pb-3">
        <div className="size-2.5 rounded-full bg-destructive/70" />
        <div className="size-2.5 rounded-full bg-warning/70" />
        <div className="size-2.5 rounded-full bg-success/70" />
        <div className="ml-3 text-xs text-muted-foreground">eros.app/dashboard</div>
      </div>
      <div className="grid grid-cols-4 gap-3 mb-4">
        {[
          { icon: Users, label: "Clientes", value: "1.284", delta: "+12%" },
          { icon: DollarSign, label: "MRR", value: "R$ 248k", delta: "+8.2%" },
          { icon: Activity, label: "Chamados", value: "37", delta: "-4%" },
          { icon: TrendingUp, label: "Uptime", value: "99.98%", delta: "+0.1%" },
        ].map((s, i) => (
          <div key={i} className="rounded-xl bg-card/60 border border-border/60 p-3">
            <s.icon className="size-4 text-brand mb-2" />
            <div className="text-xs text-muted-foreground">{s.label}</div>
            <div className="text-sm font-semibold">{s.value}</div>
            <div className="text-[10px] text-success">{s.delta}</div>
          </div>
        ))}
      </div>
      <div className="rounded-xl bg-card/60 border border-border/60 p-4">
        <div className="flex items-end justify-between gap-2 h-32">
          {bars.map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand/30 to-brand"
              style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="absolute -inset-px rounded-2xl pointer-events-none"
        style={{ background: "var(--gradient-mesh)", opacity: 0.15, mixBlendMode: "screen" }} />
    </div>
  );
}
