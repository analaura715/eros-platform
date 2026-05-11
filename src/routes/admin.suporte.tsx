import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/suporte")({
  component: Suporte,
});

const cols = [
  { name: "Aberto", color: "brand" },
  { name: "Em andamento", color: "warning" },
  { name: "Aguardando", color: "muted" },
  { name: "Finalizado", color: "success" },
];

const tickets = [
  { col: "Aberto", id: "#4821", t: "Erro relatório financeiro", cli: "Aurora", prio: "alta" },
  { col: "Aberto", id: "#4822", t: "Solicitação backup", cli: "Polar", prio: "média" },
  { col: "Em andamento", id: "#4815", t: "Novo usuário", cli: "Citrus Vale", prio: "média" },
  { col: "Em andamento", id: "#4810", t: "Migração de dados", cli: "Metalúrgica", prio: "alta" },
  { col: "Aguardando", id: "#4790", t: "Validação WhatsApp", cli: "Vértice", prio: "baixa" },
  { col: "Finalizado", id: "#4780", t: "Setup integração", cli: "Aurora", prio: "média" },
];

const prio: Record<string, string> = {
  alta: "bg-destructive/15 text-destructive border-destructive/30",
  média: "bg-warning/15 text-warning border-warning/30",
  baixa: "bg-muted text-muted-foreground border-border",
};

function Suporte() {
  return (
    <div>
      <PageHeader title="Suporte" subtitle="Gerencie chamados, prioridades e SLA."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground">Novo chamado</Button>} />
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cols.map((c) => (
          <div key={c.name} className="rounded-2xl border border-border/60 bg-card/40 p-4 min-h-[400px]">
            <div className="flex items-center justify-between mb-4">
              <div className="font-medium">{c.name}</div>
              <span className="text-xs text-muted-foreground">{tickets.filter(t => t.col === c.name).length}</span>
            </div>
            <div className="space-y-3">
              {tickets.filter((t) => t.col === c.name).map((t) => (
                <div key={t.id} className="rounded-xl border border-border/60 bg-card/80 p-3 hover:border-brand/40 transition-colors">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono text-[10px] text-muted-foreground">{t.id}</span>
                    <Badge variant="outline" className={prio[t.prio]}>{t.prio}</Badge>
                  </div>
                  <div className="text-sm font-medium">{t.t}</div>
                  <div className="text-xs text-muted-foreground mt-1">{t.cli}</div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
