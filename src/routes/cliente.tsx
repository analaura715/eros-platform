import { createFileRoute } from "@tanstack/react-router";
import { AppShell, type NavItem } from "@/components/app/AppShell";
import { LayoutDashboard, BarChart3, Receipt, LifeBuoy, Settings } from "lucide-react";

const items: NavItem[] = [
  { to: "/cliente", label: "Dashboard", icon: LayoutDashboard },
  { to: "/cliente/relatorios", label: "Relatórios", icon: BarChart3 },
  { to: "/cliente/financeiro", label: "Financeiro", icon: Receipt },
  { to: "/cliente/chamados", label: "Chamados", icon: LifeBuoy },
  { to: "/cliente/perfil", label: "Configurações", icon: Settings },
];

export const Route = createFileRoute("/cliente")({
  component: () => (
    <AppShell items={items} scope="Cliente" user={{ name: "Joana Lima", role: "Empresa Aurora" }} />
  ),
});
