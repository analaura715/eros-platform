import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import heroBackground from "@/assets/background.png";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Factory,
  ShoppingBag,
  Sprout,
  Wallet,
  Package,
  BarChart3,
  Users,
  ArrowRight,
  CheckCircle2,
  Headphones,
  Database,
  Workflow,
  Layers,
  ShieldCheck,
  MessageCircle,
  Mail,
  Phone,
  Instagram,
  Monitor,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eros Sistemas — ERP Desktop para Gestão Empresarial" },
      {
        name: "description",
        content:
          "Eros Sistemas: ERP desktop completo para indústria, comércio e citricultura. Financeiro, estoque, vendas e relatórios em um só sistema.",
      },
      { property: "og:title", content: "Eros Sistemas — ERP Desktop" },
      {
        property: "og:description",
        content: "ERP desktop completo com plataforma web complementar para clientes e suporte.",
      },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="theme-light min-h-screen flex flex-col">
      <SiteHeader />

      {/* HERO */}
      <section
        id="inicio"
        className="relative min-h-screen overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(5,10,20,0.88) 0%, rgba(5,10,20,0.72) 40%, rgba(5,10,20,0.45) 70%, rgba(5,10,20,0.30) 100%)",
          }}
        />
        <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center px-6 py-28 lg:grid-cols-[minmax(0,840px)_1fr]">
          <div className="animate-float-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand/10 px-4 py-2 text-[11px] font-medium text-brand shadow-[0_10px_30px_-20px_rgba(15,111,255,0.45)]">
              <Monitor className="size-4 text-brand" />
              ERP COMPLETO PARA GESTÃO EMPRESARIAL
            </div>
            <h1 className="mt-10 font-display text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
              Controle total da sua empresa com o <span className="text-brand">ERP Eros</span>.
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/80 sm:text-lg">
              O Eros Sistemas é um ERP desktop desenvolvido para centralizar processos, aumentar a
              produtividade e oferecer informações confiáveis para decisões estratégicas.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="rounded-xl bg-brand px-7 py-4 text-white shadow-[0_20px_80px_-40px_rgba(15,111,255,0.55)] transition-all duration-300 hover:bg-[#0057D9] hover:shadow-[0_25px_90px_-45px_rgba(15,111,255,0.55)]"
              >
                <a href="#segmentos">Conhecer o sistema</a>
              </Button>
              <Button
                asChild
                size="lg"
                className="rounded-xl border border-white/20 bg-white/10 px-7 py-4 text-white transition-all duration-300 hover:bg-white/15"
              >
                <a href="#contato">Solicitar demonstração</a>
              </Button>
            </div>
            <div className="mt-12 grid gap-4 text-sm text-white/80 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  title: "Gestão completa",
                  body: "Fluxos integrados com controle financeiro e operacional.",
                },
                {
                  title: "Informações em tempo real",
                  body: "Dados atualizados para decisões estratégicas rápidas.",
                },
                {
                  title: "Segurança e confiabilidade",
                  body: "Infraestrutura segura e suporte constante.",
                },
                {
                  title: "Suporte especializado",
                  body: "Atendimento com foco em resultados empresariais.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="flex min-h-[92px] gap-4 rounded-3xl border border-white/10 bg-white/5 px-5 py-4"
                >
                  <span className="grid h-10 w-10 place-items-center rounded-full border border-brand/40 bg-brand/10 text-brand">
                    <CheckCircle2 className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="font-semibold text-white">{item.title}</div>
                    <div className="mt-1 text-sm leading-5 text-white/70">{item.body}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="hidden lg:block" />
        </div>
      </section>

      {/* O QUE É O EROS */}
      <section id="sistema" className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader
          eyebrow="O sistema"
          title="Um ERP desenvolvido para operações reais."
          subtitle="Controle empresarial, organização financeira, gestão de estoque e suporte centralizado em um único sistema instalado na sua empresa."
        />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              icon: Wallet,
              title: "Financeiro",
              body: "Contas a pagar, receber, fluxo de caixa e conciliação.",
            },
            {
              icon: Package,
              title: "Estoque",
              body: "Controle de entradas, saídas, lotes e alertas de mínimo.",
            },
            {
              icon: BarChart3,
              title: "Relatórios",
              body: "Indicadores e relatórios gerenciais em tempo real.",
            },
            {
              icon: Users,
              title: "Gestão de clientes",
              body: "Cadastro, histórico, vendas e relacionamento centralizado.",
            },
          ].map((c) => (
            <div
              key={c.title}
              className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant transition-shadow"
            >
              <div className="size-11 rounded-xl bg-accent grid place-items-center mb-4">
                <c.icon className="size-5 text-brand" />
              </div>
              <div className="font-display text-lg font-semibold mb-1.5">{c.title}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{c.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SEGMENTOS */}
      <section id="segmentos" className="bg-surface/60 border-y border-border">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <SectionHeader
            eyebrow="Segmentos atendidos"
            title="Soluções adaptadas para diferentes operações."
            subtitle="Cada segmento conta com módulos próprios e fluxos otimizados."
          />
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              {
                icon: ShoppingBag,
                name: "Comércio",
                body: "Frente de caixa, estoque, fiscal e gestão comercial integrada.",
                to: "#contato",
              },
              {
                icon: Factory,
                name: "Indústria",
                body: "Produção, ordens de serviço, custos, estoque e operação fabril.",
                to: "#contato",
              },
              {
                icon: Sprout,
                name: "Citricultura",
                body: "Talhões, safras, colheita, controle agrícola e financeiro.",
                to: "#contato",
              },
            ].map((s) => (
              <div
                key={s.name}
                className="group rounded-2xl border border-border bg-card p-7 hover:border-brand/40 hover:shadow-elegant transition-all"
              >
                <div className="size-12 rounded-xl bg-gradient-to-br from-brand/15 to-accent grid place-items-center mb-5">
                  <s.icon className="size-5 text-brand" />
                </div>
                <div className="font-display text-xl font-semibold mb-2">{s.name}</div>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{s.body}</p>
                <a
                  href={s.to}
                  className="inline-flex items-center text-sm font-medium text-brand hover:gap-2 gap-1 transition-all"
                >
                  Conhecer segmento <ArrowRight className="size-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        <SectionHeader eyebrow="Diferenciais" title="Por que empresas escolhem a Eros" />
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[
            {
              icon: Database,
              title: "ERP consolidado",
              body: "Sistema desktop maduro, estável e em constante evolução.",
            },
            {
              icon: Headphones,
              title: "Suporte humanizado",
              body: "Atendimento direto com especialistas Eros.",
            },
            {
              icon: Layers,
              title: "Plataforma complementar",
              body: "Portal web para clientes, chamados e financeiro.",
            },
            {
              icon: Workflow,
              title: "Integrações",
              body: "Conexão com WhatsApp, fiscal, bancos e ferramentas externas.",
            },
            {
              icon: Database,
              title: "Dados centralizados",
              body: "Toda a operação em um único banco de dados confiável.",
            },
            {
              icon: ShieldCheck,
              title: "Operação simplificada",
              body: "Interface clara, fluxos diretos e treinamento eficiente.",
            },
          ].map((d) => (
            <div
              key={d.title}
              className="rounded-2xl border border-border bg-card p-6 hover:bg-accent/40 transition-colors"
            >
              <d.icon className="size-5 text-brand mb-3" />
              <div className="font-medium mb-1">{d.title}</div>
              <p className="text-sm text-muted-foreground">{d.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="duvidas" className="mx-auto max-w-3xl px-6 py-20">
        <SectionHeader eyebrow="Dúvidas" title="Perguntas frequentes" />
        <Accordion type="single" collapsible className="mt-10">
          {[
            {
              q: "O sistema Eros funciona na nuvem?",
              a: "O Eros é um ERP desktop instalado localmente na empresa, garantindo estabilidade, performance e controle dos dados. Também contamos com recursos web para suporte, painel do cliente e integrações.",
            },
            {
              q: "O sistema é desktop ou web?",
              a: "Atualmente o Eros é um ERP desktop completo. A plataforma web funciona como apoio operacional para clientes, suporte, integrações e futuras funcionalidades online.",
            },
            {
              q: "Existe acesso remoto ao sistema?",
              a: "Sim. Dependendo da estrutura da empresa, é possível configurar acesso remoto seguro para usuários autorizados.",
            },
            {
              q: "Quais segmentos o Eros atende?",
              a: "Hoje o Eros possui soluções para Comércio, Indústria e Citricultura. Cada segmento possui processos e funcionalidades específicas ajustadas para suas operações.",
            },
            {
              q: "O cliente possui painel online?",
              a: "Sim. Clientes podem acessar painel web para acompanhar informações, chamados, cobranças e futuras integrações do sistema.",
            },
            {
              q: "Como funciona o suporte técnico?",
              a: "O suporte é realizado pela equipe Eros através de atendimento humanizado, chamados técnicos e acompanhamento operacional direto com especialistas.",
            },
            {
              q: "O sistema possui emissão fiscal?",
              a: "Sim. O Eros possui recursos fiscais integrados, emissão de documentos e automações financeiras conforme o segmento da empresa.",
            },
            {
              q: "O Eros possui integração com APIs?",
              a: "Sim. A plataforma está sendo preparada para integrações com APIs financeiras, automações, painéis web e novos módulos online.",
            },
            {
              q: "Os dados da empresa ficam seguros?",
              a: "Sim. O Eros utiliza controle de acesso, estrutura segura e processos internos para proteção das informações empresariais.",
            },
            {
              q: "É possível personalizar funcionalidades?",
              a: "Sim. Algumas rotinas e módulos podem ser ajustados conforme as necessidades operacionais de cada empresa.",
            },
          ].map((f, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left hover:no-underline">{f.q}</AccordionTrigger>
              <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </section>

      {/* CONTATO */}
      <section id="contato" className="bg-surface/60 border-t border-border">
        <div className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-12">
          <div>
            <div className="text-xs uppercase tracking-widest text-brand mb-3">Contato</div>
            <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
              Vamos conversar sobre a sua operação.
            </h2>
            <p className="mt-3 text-muted-foreground max-w-md">
              Solicite uma demonstração ou fale com nossa equipe pelos canais abaixo.
            </p>
            <div className="mt-8 space-y-3">
              {[
                { icon: MessageCircle, label: "WhatsApp", value: "(17) 99192-4837" },
                { icon: Mail, label: "Email", value: "contato@erossistemas.com.br" },
                { icon: Phone, label: "Telefone", value: "(17) 99192-4837" },
                { icon: Instagram, label: "Instagram", value: "@erossistemas" },
              ].map((c) => (
                <div
                  key={c.label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-card p-3"
                >
                  <span className="size-9 rounded-lg bg-accent grid place-items-center">
                    <c.icon className="size-4 text-brand" />
                  </span>
                  <div>
                    <div className="text-[11px] uppercase tracking-wide text-muted-foreground">
                      {c.label}
                    </div>
                    <div className="text-sm font-medium text-foreground">{c.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={(e) => e.preventDefault()}
            className="rounded-2xl border border-border bg-card p-6 md:p-8 shadow-elegant space-y-4"
          >
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" placeholder="Seu nome" />
              </div>
              <div>
                <Label htmlFor="empresa">Empresa</Label>
                <Input id="empresa" placeholder="Nome da empresa" />
              </div>
            </div>
            <div>
              <Label htmlFor="telefone">Telefone</Label>
              <Input id="telefone" placeholder="(00) 00000-0000" />
            </div>
            <div>
              <Label htmlFor="mensagem">Mensagem</Label>
              <Textarea id="mensagem" rows={4} placeholder="Conte um pouco sobre sua operação..." />
            </div>
            <Button
              type="submit"
              size="lg"
              className="w-full bg-brand hover:bg-brand/90 text-brand-foreground"
            >
              Solicitar contato
            </Button>
            <p className="text-[11px] text-muted-foreground text-center">
              Ao enviar, você concorda com nossos termos e política de privacidade.
            </p>
          </form>
        </div>
      </section>

      {/* CTA acesso */}
      <section className="mx-auto max-w-7xl px-6 py-12">
        <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[rgba(5,10,20,0.35)] backdrop-blur-[10px] shadow-black/10">
          <div className="pointer-events-none absolute -inset-px">
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-brand/20 rounded-full blur-[60px]" />
          </div>

          <div className="relative z-10 mx-auto max-w-6xl px-6 py-10">
            <div className="grid md:grid-cols-[1fr_auto] items-center gap-8">
              <div>
                <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">
                  Já é cliente ou faz parte da equipe Eros?
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Acesse a plataforma complementar do ecossistema Eros.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 justify-start md:justify-end">
                <Button
                  asChild
                  size="sm"
                  variant="outline"
                  className="rounded-full border border-white/20 bg-[rgba(255,255,255,0.08)] px-5 py-2 text-white/90 transition duration-300 hover:bg-white/15"
                >
                  <Link to="/login/funcionario">Área do Funcionário</Link>
                </Button>

                <Button
                  asChild
                  size="sm"
                  className="rounded-full bg-brand px-5 py-2 text-white shadow-[0_20px_70px_-40px_rgba(15,111,255,0.8)] transition duration-300 hover:bg-[#0057D9]"
                >
                  <Link to="/login/cliente">Área do Cliente</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>




      <SiteFooter />
    </div>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <div className="text-xs uppercase tracking-widest text-brand mb-3 font-medium">{eyebrow}</div>
      <h2 className="font-display text-3xl md:text-4xl font-semibold text-foreground">{title}</h2>
      {subtitle && <p className="mt-4 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}
