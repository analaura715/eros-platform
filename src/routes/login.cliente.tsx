import React, { useState } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { Sparkles, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/login/cliente")({
  component: ClientLogin,
});

function ClientLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  return (
    <AuthShell variant="cliente">
      <form
        onSubmit={(e) => {
          e.preventDefault();

          setLoading(true);

          setTimeout(() => {
            navigate({ to: "/cliente" });
          }, 600);
        }}
        className="space-y-5"
      >
        <div>
          <Label htmlFor="email">E-mail corporativo</Label>

          <Input
            id="email"
            type="email"
            placeholder="voce@empresa.com"
            required
            defaultValue="cliente@empresa.com"
          />
        </div>

        <div>
          <Label htmlFor="senha">Senha</Label>

          <Input id="senha" type="password" required defaultValue="demo1234" />
        </div>

        <Button
          type="submit"
          className="w-full bg-brand hover:bg-brand/90 text-brand-foreground"
          disabled={loading}
        >
          {loading ? "Entrando..." : "Acessar portal do cliente"}
        </Button>

        <p className="text-xs text-muted-foreground text-center">
          É da equipe Eros?{" "}
          <Link to="/login/funcionario" className="text-brand hover:underline">
            Entrar como funcionário
          </Link>
        </p>
      </form>
    </AuthShell>
  );
}

export function AuthShell({
  children,
  variant,
}: {
  children: React.ReactNode;
  variant: "cliente" | "funcionario";
}) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="relative hidden lg:flex flex-col justify-between p-10 bg-surface border-r border-border/60 overflow-hidden">
        <div className="absolute inset-0 bg-grid opacity-30" />

        <div
          className="absolute inset-0"
          style={{
            background: "var(--gradient-mesh)",
            opacity: 0.25,
          }}
        />

        <Link
          to="/"
          className="relative flex items-center gap-2 font-display font-semibold text-lg"
        >
          <span className="size-8 rounded-lg bg-gradient-to-br from-brand to-brand-muted grid place-items-center">
            <Sparkles className="size-4 text-white" />
          </span>
          Eros Platform
        </Link>

        <div className="relative">
          <div className="text-xs uppercase tracking-widest text-brand mb-3">
            {variant === "cliente" ? "Portal do Cliente" : "Área Interna Eros"}
          </div>

          <h2 className="font-display text-4xl font-semibold text-gradient">
            {variant === "cliente"
              ? "Sua operação, no seu controle."
              : "Operação Eros em um só lugar."}
          </h2>

          <p className="mt-3 text-muted-foreground max-w-md">
            {variant === "cliente"
              ? "Acesse cobranças, chamados, relatórios e configurações da sua empresa."
              : "Gerencie clientes, financeiro, suporte e tarefas do time."}
          </p>
        </div>

        <div className="relative text-xs text-muted-foreground">© 2026 Eros</div>
      </div>

      <div className="flex flex-col">
        <div className="p-6">
          <Button asChild variant="ghost" size="sm">
            <Link to="/">
              <ArrowLeft className="size-4 mr-1" />
              Voltar
            </Link>
          </Button>
        </div>

        <div className="flex-1 grid place-items-center px-6 pb-12">
          <div className="w-full max-w-sm">
            <h1 className="font-display text-3xl font-semibold mb-2">
              {variant === "cliente" ? "Entrar como cliente" : "Entrar como funcionário"}
            </h1>

            <p className="text-sm text-muted-foreground mb-8">
              Use suas credenciais para acessar a plataforma.
            </p>

            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
