import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export const Route = createFileRoute("/admin/tarefas")({
  component: Tarefas,
});

const cols = ["Backlog", "Em progresso", "Em revisão", "Concluído"];
const tasks = [
  { c: "Backlog", t: "Mapear novo onboarding citricultura", who: "RC", tag: "produto" },
  { c: "Backlog", t: "Migrar billing para v2", who: "JL", tag: "engenharia" },
  { c: "Em progresso", t: "Dashboard cliente — release", who: "RC", tag: "produto" },
  { c: "Em progresso", t: "Integração WhatsApp Cloud API", who: "MG", tag: "engenharia" },
  { c: "Em revisão", t: "Política de SLA suporte", who: "JL", tag: "ops" },
  { c: "Concluído", t: "Landing institucional", who: "RC", tag: "design" },
];

function Tarefas() {
  return (
    <div>
      <PageHeader title="Tarefas & Operações" subtitle="Kanban operacional do time Eros."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground"><Plus className="size-4 mr-1" /> Nova tarefa</Button>} />
      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
        {cols.map((c) => (
          <div key={c} className="rounded-2xl border border-border/60 bg-card/40 p-4 min-h-[420px]">
            <div className="flex items-center justify-between mb-4">
              <div className="font-medium">{c}</div>
              <span className="text-xs text-muted-foreground">{tasks.filter(t => t.c === c).length}</span>
            </div>
            <div className="space-y-3">
              {tasks.filter((t) => t.c === c).map((t, i) => (
                <div key={i} className="rounded-xl border border-border/60 bg-card/80 p-3 hover:border-brand/40 transition-colors">
                  <Badge variant="outline" className="mb-2 text-[10px] uppercase tracking-wide">{t.tag}</Badge>
                  <div className="text-sm font-medium leading-snug mb-3">{t.t}</div>
                  <div className="flex items-center justify-between">
                    <Avatar className="size-6">
                      <AvatarFallback className="text-[10px] bg-brand/20 text-brand">{t.who}</AvatarFallback>
                    </Avatar>
                    <span className="text-[10px] text-muted-foreground">due 12/11</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
