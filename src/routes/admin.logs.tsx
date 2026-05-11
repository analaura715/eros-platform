import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";

export const Route = createFileRoute("/admin/logs")({
  component: Logs,
});

const logs = [
  { t: "10:24", a: "rafael@eros.app", ev: "Login realizado", ip: "192.168.1.4" },
  { t: "10:22", a: "sistema", ev: "Cobrança INV-2901 gerada", ip: "—" },
  { t: "09:48", a: "joana@eros.app", ev: "Atualizou dados de Empresa Aurora", ip: "187.20.4.11" },
  { t: "09:31", a: "marcos@eros.app", ev: "Respondeu chamado #4815", ip: "187.20.4.55" },
  { t: "09:10", a: "sistema", ev: "Backup diário concluído", ip: "—" },
];

function Logs() {
  return (
    <div>
      <PageHeader title="Logs do sistema" subtitle="Histórico de ações e rastreamento operacional." />
      <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden font-mono text-xs">
        {logs.map((l, i) => (
          <div key={i} className="grid grid-cols-12 gap-4 px-6 py-3 border-b border-border/60 last:border-0 hover:bg-accent/30">
            <div className="col-span-1 text-muted-foreground">{l.t}</div>
            <div className="col-span-3 text-brand">{l.a}</div>
            <div className="col-span-6">{l.ev}</div>
            <div className="col-span-2 text-right text-muted-foreground">{l.ip}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
