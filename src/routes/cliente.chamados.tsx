import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/cliente/chamados")({
  component: Chamados,
});

const tickets = [
  { id: "#4821", titulo: "Erro ao gerar relatório financeiro", prio: "alta", status: "Em andamento", upd: "há 1h" },
  { id: "#4815", titulo: "Solicitação de novo usuário", prio: "média", status: "Aguardando retorno", upd: "há 3h" },
  { id: "#4790", titulo: "Integração WhatsApp", prio: "baixa", status: "Finalizado", upd: "ontem" },
  { id: "#4781", titulo: "Dúvida sobre cobrança", prio: "média", status: "Aberto", upd: "ontem" },
];

const sColor: Record<string, string> = {
  "Aberto": "bg-brand/15 text-brand border-brand/30",
  "Em andamento": "bg-warning/15 text-warning border-warning/30",
  "Aguardando retorno": "bg-accent text-accent-foreground border-border",
  "Finalizado": "bg-success/15 text-success border-success/30",
};

function Chamados() {
  return (
    <div>
      <PageHeader
        title="Chamados"
        subtitle="Acompanhe e abra solicitações de suporte."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground"><Plus className="size-4 mr-1" /> Novo chamado</Button>}
      />
      <div className="grid gap-3">
        {tickets.map((t) => (
          <div key={t.id} className="rounded-2xl border border-border/60 bg-card/60 p-5 flex items-center gap-4 hover:bg-card/90 transition-colors">
            <div className="font-mono text-xs text-muted-foreground w-16">{t.id}</div>
            <div className="flex-1">
              <div className="font-medium">{t.titulo}</div>
              <div className="text-xs text-muted-foreground mt-1">Prioridade {t.prio} · atualizado {t.upd}</div>
            </div>
            <Badge variant="outline" className={sColor[t.status]}>{t.status}</Badge>
            <Button variant="ghost" size="sm">Abrir</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
