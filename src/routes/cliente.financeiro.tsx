import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";

export const Route = createFileRoute("/cliente/financeiro")({
  component: Financeiro,
});

const cobrancas = [
  { id: "INV-2841", desc: "Mensalidade Outubro", venc: "10/10/2026", valor: "R$ 4.890,00", status: "pago" },
  { id: "INV-2877", desc: "Mensalidade Novembro", venc: "10/11/2026", valor: "R$ 4.890,00", status: "pendente" },
  { id: "INV-2901", desc: "Setup integração WhatsApp", venc: "20/11/2026", valor: "R$ 1.200,00", status: "pendente" },
  { id: "INV-2799", desc: "Mensalidade Setembro", venc: "10/09/2026", valor: "R$ 4.890,00", status: "pago" },
  { id: "INV-2750", desc: "Mensalidade Agosto", venc: "10/08/2026", valor: "R$ 4.890,00", status: "atrasado" },
];

const statusColor = {
  pago: "bg-success/15 text-success border-success/30",
  pendente: "bg-warning/15 text-warning border-warning/30",
  atrasado: "bg-destructive/15 text-destructive border-destructive/30",
} as const;

function Financeiro() {
  return (
    <div>
      <PageHeader title="Financeiro" subtitle="Gerencie cobranças, vencimentos e histórico." />
      <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-medium">Cobrança</th>
              <th className="text-left px-6 py-3 font-medium">Descrição</th>
              <th className="text-left px-6 py-3 font-medium">Vencimento</th>
              <th className="text-left px-6 py-3 font-medium">Valor</th>
              <th className="text-left px-6 py-3 font-medium">Status</th>
              <th className="text-right px-6 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {cobrancas.map((c) => (
              <tr key={c.id} className="border-t border-border/60 hover:bg-accent/30 transition-colors">
                <td className="px-6 py-4 font-medium">{c.id}</td>
                <td className="px-6 py-4 text-muted-foreground">{c.desc}</td>
                <td className="px-6 py-4">{c.venc}</td>
                <td className="px-6 py-4 font-medium">{c.valor}</td>
                <td className="px-6 py-4">
                  <Badge variant="outline" className={statusColor[c.status as keyof typeof statusColor]}>
                    {c.status}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-right">
                  <Button size="sm" variant="ghost"><Download className="size-3.5 mr-1" /> Boleto</Button>
                  {c.status !== "pago" && (
                    <Button size="sm" className="ml-2 bg-brand hover:bg-brand/90 text-brand-foreground">Pagar</Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
