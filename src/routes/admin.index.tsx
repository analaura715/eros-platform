import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/app/AppShell";
import { Users, DollarSign, Headset, Activity } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, PieChart, Pie, Cell } from "recharts";

export const Route = createFileRoute("/admin/")({
  component: AdminDash,
});

const data = Array.from({ length: 14 }).map((_, i) => ({ d: `${i + 1}`, mrr: 180 + i * 5 + Math.round(Math.random() * 15) }));
const pie = [
  { n: "Indústria", v: 42, c: "oklch(0.62 0.2 255)" },
  { n: "Comércio", v: 33, c: "oklch(0.7 0.17 160)" },
  { n: "Citricultura", v: 25, c: "oklch(0.78 0.16 75)" },
];

function AdminDash() {
  return (
    <div>
      <PageHeader title="Painel Eros" subtitle="Operação interna em tempo real." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={Users} label="Clientes ativos" value="1.284" delta="+24" />
        <StatCard icon={Activity} label="Online agora" value="312" delta="+18" />
        <StatCard icon={DollarSign} label="Faturamento mês" value="R$ 1.4M" delta="+9.2%" />
        <StatCard icon={Headset} label="Chamados hoje" value="47" delta="-6%" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="font-display text-lg font-semibold mb-4">MRR — últimos 14 dias</div>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={data}>
              <defs>
                <linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="oklch(0.62 0.2 255)" stopOpacity={0.5} />
                  <stop offset="100%" stopColor="oklch(0.62 0.2 255)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="d" stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <YAxis stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <Tooltip contentStyle={{ background: "oklch(0.22 0.02 260)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Area type="monotone" dataKey="mrr" stroke="oklch(0.62 0.2 255)" strokeWidth={2} fill="url(#ag)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="font-display text-lg font-semibold mb-4">Distribuição</div>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={pie} dataKey="v" nameKey="n" innerRadius={50} outerRadius={80} paddingAngle={3}>
                {pie.map((p) => <Cell key={p.n} fill={p.c} />)}
              </Pie>
              <Tooltip contentStyle={{ background: "oklch(0.22 0.02 260)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-4">
            {pie.map((p) => (
              <div key={p.n} className="flex items-center justify-between text-sm">
                <span className="flex items-center gap-2">
                  <span className="size-2 rounded-full" style={{ background: p.c }} /> {p.n}
                </span>
                <span className="text-muted-foreground">{p.v}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
