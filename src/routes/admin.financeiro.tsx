import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { DollarSign, AlertTriangle, CheckCircle2, Clock, Plus } from "lucide-react";

export const Route = createFileRoute("/admin/financeiro")({
  component: AdminFin,
});

const lanc = [
  { cli: "Empresa Aurora", desc: "Mensalidade Nov", val: "R$ 4.890", venc: "10/11", status: "pendente" },
  { cli: "Citrus Vale", desc: "Mensalidade Nov", val: "R$ 7.200", venc: "05/11", status: "pago" },
  { cli: "Metalúrgica Norte", desc: "Mensalidade Out", val: "R$ 9.500", venc: "10/10", status: "atrasado" },
  { cli: "Loja Vértice", desc: "Setup CRM", val: "R$ 1.500", venc: "15/11", status: "pendente" },
];
const sColor: Record<string,string> = {
  pago: "bg-success/15 text-success border-success/30",
  pendente: "bg-warning/15 text-warning border-warning/30",
  atrasado: "bg-destructive/15 text-destructive border-destructive/30",
};

function AdminFin() {
  return (
    <div>
      <PageHeader
        title="Financeiro"
        subtitle="Lance cobranças, controle pagamentos e fluxo."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground"><Plus className="size-4 mr-1" /> Nova cobrança</Button>}
      />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard icon={DollarSign} label="A receber" value="R$ 412k" delta="+5%" />
        <StatCard icon={CheckCircle2} label="Recebido mês" value="R$ 988k" delta="+12%" />
        <StatCard icon={Clock} label="Pendente" value="R$ 87k" />
        <StatCard icon={AlertTriangle} label="Inadimplência" value="3.2%" delta="-0.4%" />
      </div>
      <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-medium">Cliente</th>
              <th className="text-left px-6 py-3 font-medium">Descrição</th>
              <th className="text-left px-6 py-3 font-medium">Valor</th>
              <th className="text-left px-6 py-3 font-medium">Vencimento</th>
              <th className="text-left px-6 py-3 font-medium">Status</th>
              <th className="text-right px-6 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {lanc.map((l, i) => (
              <tr key={i} className="border-t border-border/60 hover:bg-accent/30">
                <td className="px-6 py-4 font-medium">{l.cli}</td>
                <td className="px-6 py-4 text-muted-foreground">{l.desc}</td>
                <td className="px-6 py-4">{l.val}</td>
                <td className="px-6 py-4">{l.venc}</td>
                <td className="px-6 py-4"><Badge variant="outline" className={sColor[l.status]}>{l.status}</Badge></td>
                <td className="px-6 py-4 text-right">
                  <Button size="sm" variant="ghost">Editar</Button>
                  <Button size="sm" className="ml-2 bg-brand hover:bg-brand/90 text-brand-foreground">Dar baixa</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
