import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/app/AppShell";
import { Activity, DollarSign, LifeBuoy, TrendingUp } from "lucide-react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/cliente/")({
  component: ClientDashboard,
});

const chart = Array.from({ length: 12 }).map((_, i) => ({
  m: ["Jan","Fev","Mar","Abr","Mai","Jun","Jul","Ago","Set","Out","Nov","Dez"][i],
  v: 40 + Math.round(Math.sin(i / 1.5) * 20 + i * 4 + Math.random() * 8),
}));

const activities = [
  { t: "Cobrança paga", d: "NF #2841 — R$ 4.890,00", time: "há 2h" },
  { t: "Chamado finalizado", d: "Integração WhatsApp concluída", time: "há 5h" },
  { t: "Relatório gerado", d: "Operacional Outubro/26", time: "ontem" },
  { t: "Nova cobrança", d: "Mensalidade Novembro", time: "ontem" },
];

function ClientDashboard() {
  return (
    <div>
      <PageHeader title="Visão geral" subtitle="Bem-vinda, Joana. Aqui está o resumo da sua operação." />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={DollarSign} label="Faturamento mês" value="R$ 184.2k" delta="+12.4%" />
        <StatCard icon={Activity} label="Operações ativas" value="248" delta="+3.1%" />
        <StatCard icon={LifeBuoy} label="Chamados abertos" value="3" delta="-2" />
        <StatCard icon={TrendingUp} label="Performance" value="98.7%" delta="+0.4%" />
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <div className="font-display text-lg font-semibold">Performance operacional</div>
              <div className="text-xs text-muted-foreground">Últimos 12 meses</div>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <AreaChart data={chart}>
                <defs>
                  <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="oklch(0.62 0.2 255)" stopOpacity={0.5} />
                    <stop offset="100%" stopColor="oklch(0.62 0.2 255)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
                <XAxis dataKey="m" stroke="oklch(0.7 0.02 255)" fontSize={12} />
                <YAxis stroke="oklch(0.7 0.02 255)" fontSize={12} />
                <Tooltip contentStyle={{ background: "oklch(0.22 0.02 260)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
                <Area type="monotone" dataKey="v" stroke="oklch(0.62 0.2 255)" strokeWidth={2} fill="url(#g1)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6">
          <div className="font-display text-lg font-semibold mb-4">Atividades recentes</div>
          <div className="space-y-4">
            {activities.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="size-2 mt-2 rounded-full bg-brand" />
                <div className="flex-1">
                  <div className="text-sm font-medium">{a.t}</div>
                  <div className="text-xs text-muted-foreground">{a.d}</div>
                </div>
                <div className="text-xs text-muted-foreground">{a.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
