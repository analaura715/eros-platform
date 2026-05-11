import { createFileRoute } from "@tanstack/react-router";
import { AppShell, type NavItem } from "@/components/app/AppShell";
import {
  LayoutDashboard, Users, Wallet, Headset, Kanban, Calendar, Shield, MessageSquare, FileClock,
} from "lucide-react";

const items: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/clientes", label: "Clientes", icon: Users },
  { to: "/admin/financeiro", label: "Financeiro", icon: Wallet },
  { to: "/admin/suporte", label: "Suporte", icon: Headset },
  { to: "/admin/tarefas", label: "Tarefas", icon: Kanban },
  { to: "/admin/reunioes", label: "Reuniões", icon: Calendar },
  { to: "/admin/whatsapp", label: "WhatsApp", icon: MessageSquare },
  { to: "/admin/acessos", label: "Permissões", icon: Shield },
  { to: "/admin/logs", label: "Logs", icon: FileClock },
];

export const Route = createFileRoute("/admin")({
  component: () => (
    <AppShell items={items} scope="Eros Interno" user={{ name: "Rafael Costa", role: "Administrador" }} />
  ),
});
