import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/app/AppShell";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Plus, Search } from "lucide-react";

export const Route = createFileRoute("/admin/clientes")({
  component: Clientes,
});

const clientes = [
  { nome: "Empresa Aurora", seg: "Comércio", status: "ativo", mrr: "R$ 4.890", chamados: 3 },
  { nome: "Citrus Vale", seg: "Citricultura", status: "ativo", mrr: "R$ 7.200", chamados: 1 },
  { nome: "Metalúrgica Norte", seg: "Indústria", status: "bloqueado", mrr: "R$ 9.500", chamados: 5 },
  { nome: "Loja Vértice", seg: "Comércio", status: "ativo", mrr: "R$ 2.300", chamados: 0 },
  { nome: "Fazenda Sol Nascente", seg: "Citricultura", status: "ativo", mrr: "R$ 6.100", chamados: 2 },
  { nome: "Indústria Polar", seg: "Indústria", status: "trial", mrr: "R$ 0", chamados: 0 },
];

const sColor: Record<string, string> = {
  ativo: "bg-success/15 text-success border-success/30",
  bloqueado: "bg-destructive/15 text-destructive border-destructive/30",
  trial: "bg-warning/15 text-warning border-warning/30",
};

function Clientes() {
  return (
    <div>
      <PageHeader
        title="Clientes"
        subtitle="Gerencie a base de clientes da Eros."
        actions={<Button className="bg-brand hover:bg-brand/90 text-brand-foreground"><Plus className="size-4 mr-1" /> Novo cliente</Button>}
      />
      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
        <Input placeholder="Buscar cliente..." className="pl-9 bg-surface/60" />
      </div>
      <div className="rounded-2xl border border-border/60 bg-card/60 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-surface/60 text-xs uppercase text-muted-foreground">
            <tr>
              <th className="text-left px-6 py-3 font-medium">Cliente</th>
              <th className="text-left px-6 py-3 font-medium">Segmento</th>
              <th className="text-left px-6 py-3 font-medium">Status</th>
              <th className="text-left px-6 py-3 font-medium">MRR</th>
              <th className="text-left px-6 py-3 font-medium">Chamados</th>
              <th className="text-right px-6 py-3 font-medium">Ações</th>
            </tr>
          </thead>
          <tbody>
            {clientes.map((c) => (
              <tr key={c.nome} className="border-t border-border/60 hover:bg-accent/30">
                <td className="px-6 py-4 font-medium">{c.nome}</td>
                <td className="px-6 py-4 text-muted-foreground">{c.seg}</td>
                <td className="px-6 py-4"><Badge variant="outline" className={sColor[c.status]}>{c.status}</Badge></td>
                <td className="px-6 py-4">{c.mrr}</td>
                <td className="px-6 py-4">{c.chamados}</td>
                <td className="px-6 py-4 text-right">
                  <Button variant="ghost" size="sm">Ver</Button>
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
