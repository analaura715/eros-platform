import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/cliente/perfil")({
  component: Perfil,
});

function Perfil() {
  return (
    <div>
      <PageHeader title="Configurações" subtitle="Gerencie seus dados, senha e notificações." />
      <div className="grid lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 space-y-5">
          <div className="font-display text-lg font-semibold">Dados da conta</div>
          <div><Label>Nome</Label><Input defaultValue="Joana Lima" /></div>
          <div><Label>E-mail</Label><Input defaultValue="joana@aurora.com" /></div>
          <div><Label>Empresa</Label><Input defaultValue="Empresa Aurora" /></div>
          <Button className="bg-brand hover:bg-brand/90 text-brand-foreground">Salvar alterações</Button>
        </div>
        <div className="rounded-2xl border border-border/60 bg-card/60 p-6 space-y-5">
          <div className="font-display text-lg font-semibold">Segurança & Notificações</div>
          <div><Label>Nova senha</Label><Input type="password" placeholder="••••••••" /></div>
          <div><Label>Confirmar senha</Label><Input type="password" placeholder="••••••••" /></div>
          <div className="space-y-3 pt-2">
            {["Notificar cobranças", "Notificar chamados", "Resumo semanal", "Alertas WhatsApp"].map((n) => (
              <div key={n} className="flex items-center justify-between">
                <span className="text-sm">{n}</span>
                <Switch defaultChecked />
              </div>
            ))}
          </div>
          <Button variant="outline">Atualizar senha</Button>
        </div>
      </div>
    </div>
  );
}
