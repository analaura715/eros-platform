import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Bar, BarChart, CartesianGrid, Legend, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export const Route = createFileRoute("/cliente/relatorios")({
  component: Relatorios,
});

const data = Array.from({ length: 8 }).map((_, i) => ({
  s: `S${i + 1}`,
  vendas: 80 + Math.round(Math.random() * 60),
  meta: 110,
}));

function Relatorios() {
  return (
    <div>
      <PageHeader title="Relatórios" subtitle="Acompanhe métricas e performance da operação." />
      <div className="grid lg:grid-cols-2 gap-6">
        <Card title="Volume semanal">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="s" stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <YAxis stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <Tooltip contentStyle={{ background: "oklch(0.22 0.02 260)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Bar dataKey="vendas" fill="oklch(0.62 0.2 255)" radius={[6,6,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Vendas vs Meta">
          <ResponsiveContainer width="100%" height={280}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(1 0 0 / 0.06)" />
              <XAxis dataKey="s" stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <YAxis stroke="oklch(0.7 0.02 255)" fontSize={12} />
              <Tooltip contentStyle={{ background: "oklch(0.22 0.02 260)", border: "1px solid oklch(1 0 0 / 0.1)", borderRadius: 12 }} />
              <Legend />
              <Line type="monotone" dataKey="vendas" stroke="oklch(0.62 0.2 255)" strokeWidth={2} />
              <Line type="monotone" dataKey="meta" stroke="oklch(0.7 0.17 160)" strokeDasharray="4 4" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-6">
      <div className="font-display text-lg font-semibold mb-4">{title}</div>
      {children}
    </div>
  );
}
