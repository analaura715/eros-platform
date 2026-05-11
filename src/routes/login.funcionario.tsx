import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { AuthShell } from "./login.cliente";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

export const Route = createFileRoute("/login/funcionario")({
  component: EmployeeLogin,
});

function EmployeeLogin() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  return (
    <AuthShell variant="funcionario">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setLoading(true);
          setTimeout(() => navigate({ to: "/admin" }), 600);
        }}
        className="space-y-5"
      >
        <div>
          <Label htmlFor="email">E-mail Eros</Label>
          <Input id="email" type="email" required defaultValue="time@eros.app" />
        </div>
        <div>
          <Label htmlFor="senha">Senha</Label>
          <Input id="senha" type="password" required defaultValue="demo1234" />
        </div>
        <Button type="submit" className="w-full bg-brand hover:bg-brand/90 text-brand-foreground" disabled={loading}>
          {loading ? "Entrando..." : "Acessar painel interno"}
        </Button>
        <p className="text-xs text-muted-foreground text-center">
          É cliente? <Link to="/login/cliente" className="text-brand hover:underline">Entrar como cliente</Link>
        </p>
      </form>
    </AuthShell>
  );
}
