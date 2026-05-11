import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/admin/acessos")({
  component: Acessos,
});

const users = [
  { nome: "Rafael Costa", email: "rafael@eros.app", role: "Administrador", area: "Operações" },
  { nome: "Joana Lima", email: "joana@eros.app", role: "Financeiro", area: "Financeiro" },
  { nome: "Marcos Garcia", email: "marcos@eros.app", role: "Suporte", area: "Suporte" },
  { nome: "Ana Reis", email: "ana@eros.app", role: "Comercial", area: "Comercial" },
];

const rColor: Record<string,string> = {
  Administrador: "bg-brand/15 text-brand border-brand/30",
  Financeiro: "bg-success/15 text-success border-success/30",
  Suporte: "bg-warning/15 text-warning border-warning/30",
  Comercial: "bg-accent text-accent-foreground border-border",
};

function Acessos() {
  return (
    <div>
      <PageHeader title="Permissões" subtitle="Controle de acesso por nível e área."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground">Convidar usuário</Button>} />
      <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-medium">Usuário</th>
              <th className="text-left px-6 py-3 font-medium">E-mail</th>
              <th className="text-left px-6 py-3 font-medium">Nível</th>
              <th className="text-left px-6 py-3 font-medium">Área</th>
              <th className="text-right px-6 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.email} className="border-t border-border/60 hover:bg-accent/30">
                <td className="px-6 py-4 font-medium">{u.nome}</td>
                <td className="px-6 py-4 text-muted-foreground">{u.email}</td>
                <td className="px-6 py-4"><Badge variant="outline" className={rColor[u.role]}>{u.role}</Badge></td>
                <td className="px-6 py-4">{u.area}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm">Editar</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
