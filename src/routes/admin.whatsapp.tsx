import { createFileRoute } from "@tanstack/react-router";
import { PageHeader, StatCard } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { MessageSquare, CheckCircle2, Send } from "lucide-react";

export const Route = createFileRoute("/admin/whatsapp")({
  component: WA,
});

function WA() {
  return (
    <div>
      <PageHeader title="Integração WhatsApp" subtitle="Mensagens automáticas e comunicação com clientes." />
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        <StatCard icon={Send} label="Mensagens enviadas" value="12.480" delta="+18%" />
        <StatCard icon={CheckCircle2} label="Entregues" value="98.4%" />
        <StatCard icon={MessageSquare} label="Conversas ativas" value="142" />
      </div>
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 space-y-4">
          <div className="font-display text-lg font-semibold">Status da conexão</div>
          <div className="flex items-center justify-between p-4 rounded-xl bg-success/10 border border-success/30">
            <div>
              <div className="font-medium text-success">Conectado</div>
              <div className="text-xs text-muted-foreground">Número: +55 19 99999-0000</div>
            </div>
            <CheckCircle2 className="size-5 text-success" />
          </div>
          <Button variant="outline" className="w-full">Reconectar</Button>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 space-y-4">
          <div className="font-display text-lg font-semibold">Automações</div>
          {["Lembrete de cobrança", "Confirmação de pagamento", "Abertura de chamado", "Pesquisa de satisfação"].map((a) => (
            <div key={a} className="flex items-center justify-between">
              <span className="text-sm">{a}</span>
              <Switch defaultChecked />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
