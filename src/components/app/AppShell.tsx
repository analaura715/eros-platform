import { Link, useRouterState, Outlet } from "@tanstack/react-router";
import { Sparkles, Bell, Search, type LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

export function AppShell({
  items,
  scope,
  user,
}: {
  items: NavItem[];
  scope: "Cliente" | "Eros Interno";
  user: { name: string; role: string };
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <div className="min-h-screen flex bg-background">
      <aside className="hidden md:flex w-64 flex-col border-r border-border/60 bg-sidebar">
        <Link to="/" className="h-16 px-6 flex items-center gap-2 font-display font-semibold border-b border-border/60">
          <span className="size-7 rounded-lg bg-gradient-to-br from-brand to-brand-muted grid place-items-center">
            <Sparkles className="size-3.5 text-white" />
          </span>
          Eros
        </Link>
        <div className="px-3 py-2 mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">{scope}</div>
        <nav className="flex-1 px-3 space-y-1">
          {items.map((it) => {
            const active = pathname === it.to || (it.to !== items[0].to && pathname.startsWith(it.to));
            return (
              <Link
                key={it.to}
                to={it.to}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition-colors ${
                  active
                    ? "bg-brand/15 text-foreground border border-brand/30"
                    : "text-muted-foreground hover:text-foreground hover:bg-accent/50"
                }`}
              >
                <it.icon className="size-4" />
                {it.label}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border/60 flex items-center gap-3">
          <Avatar className="size-9">
            <AvatarFallback className="bg-brand/20 text-brand text-xs">
              {user.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </AvatarFallback>
          </Avatar>
          <div className="text-xs">
            <div className="font-medium">{user.name}</div>
            <div className="text-muted-foreground">{user.role}</div>
          </div>
        </div>
      </aside>
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b border-border/60 px-6 flex items-center gap-4 bg-background/60 backdrop-blur-xl">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
            <Input placeholder="Buscar..." className="pl-9 bg-surface/60" />
          </div>
          <button className="relative size-9 grid place-items-center rounded-lg hover:bg-accent/50">
            <Bell className="size-4" />
            <span className="absolute top-2 right-2 size-1.5 rounded-full bg-brand" />
          </button>
        </header>
        <div className="flex-1 p-8 overflow-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between mb-8">
      <div>
        <h1 className="font-display text-3xl font-semibold">{title}</h1>
        {subtitle && <p className="text-muted-foreground mt-1">{subtitle}</p>}
      </div>
      {actions && <div className="flex gap-2">{actions}</div>}
    </div>
  );
}

export function StatCard({
  icon: Icon, label, value, delta, positive = true,
}: {
  icon: LucideIcon; label: string; value: string; delta?: string; positive?: boolean;
}) {
  return (
    <div className="rounded-2xl border border-border/60 bg-card/60 p-5 hover:bg-card/90 transition-colors">
      <div className="flex items-center justify-between mb-3">
        <span className="size-9 rounded-lg bg-brand/10 grid place-items-center">
          <Icon className="size-4 text-brand" />
        </span>
        {delta && (
          <span className={`text-xs font-medium ${positive ? "text-success" : "text-destructive"}`}>{delta}</span>
        )}
      </div>
      <div className="text-2xl font-semibold font-display">{value}</div>
      <div className="text-xs text-muted-foreground mt-1">{label}</div>
    </div>
  );
}
