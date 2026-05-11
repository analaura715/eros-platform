import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Calendar, Plus, Users } from "lucide-react";

export const Route = createFileRoute("/admin/reunioes")({
  component: Reunioes,
});

const meets = [
  { t: "Kickoff Citrus Vale", d: "Hoje · 14:00", who: ["RC", "JL", "MG"], tipo: "Cliente" },
  { t: "Review semanal produto", d: "Amanhã · 09:30", who: ["RC", "JL"], tipo: "Interno" },
  { t: "Apresentação proposta — Polar", d: "Sex 14/11 · 10:00", who: ["MG"], tipo: "Comercial" },
];

function Reunioes() {
  return (
    <div>
      <PageHeader title="Reuniões" subtitle="Agenda do time e participantes."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground"><Plus className="size-4 mr-1" /> Agendar</Button>} />
      <div className="grid gap-3">
        {meets.map((m, i) => (
          <div key={i} className="rounded-2xl border border-border/60 bg-card/60 p-5 flex items-center gap-5 hover:bg-card/90 transition-colors">
            <div className="size-12 rounded-xl bg-brand/10 grid place-items-center">
              <Calendar className="size-5 text-brand" />
            </div>
            <div className="flex-1">
              <div className="font-medium">{m.t}</div>
              <div className="text-xs text-muted-foreground mt-1">{m.d} · {m.tipo}</div>
            </div>
            <div className="flex items-center gap-1 text-xs text-muted-foreground">
              <Users className="size-3.5" /> {m.who.length}
            </div>
            <Button variant="ghost" size="sm">Detalhes</Button>
          </div>
        ))}
      </div>
    </div>
  );
}
