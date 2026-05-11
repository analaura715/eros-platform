import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/SiteHeader";
import { SiteFooter } from "@/components/site/SiteFooter";
import { Mail, Phone, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/policies")({
  head: () => ({
    meta: [
      { title: "Políticas e Privacidade — Eros Sistemas" },
      {
        name: "description",
        content:
          "Política de Privacidade, Termos de Uso e informações LGPD da Eros Sistemas.",
      },
    ],
  }),
  component: Policies,
});

function Policies() {
  return (
    <div className="theme-light min-h-screen flex flex-col">
      <SiteHeader />

      {/* Hero Section */}
      <section className="relative bg-white border-b border-gray-200 pt-32 pb-16">
        <div className="mx-auto max-w-4xl px-6">
          <h1 className="font-display text-4xl md:text-5xl font-semibold text-gray-900 mb-3">
            Políticas e Privacidade
          </h1>
          <p className="text-lg text-gray-600">
            Conheça nossos compromissos com segurança, privacidade e conformidade legal.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Última atualização: Maio de 2026
          </p>
        </div>
      </section>

      {/* Conteúdo Principal */}
      <section className="flex-1 bg-white py-16">
        <div className="mx-auto max-w-4xl px-6">
          {/* Índice */}
          <div className="mb-12 p-6 bg-blue-50 rounded-xl border border-blue-100">
            <h2 className="font-semibold text-gray-900 mb-4">Índice</h2>
            <ul className="space-y-2 text-sm text-blue-900">
              <li>
                <a href="#politica-privacidade" className="hover:text-blue-600 underline">
                  1. Política de Privacidade
                </a>
              </li>
              <li>
                <a href="#uso-dados" className="hover:text-blue-600 underline">
                  2. Uso de Dados
                </a>
              </li>
              <li>
                <a href="#lgpd" className="hover:text-blue-600 underline">
                  3. LGPD
                </a>
              </li>
              <li>
                <a href="#termos-uso" className="hover:text-blue-600 underline">
                  4. Termos de Uso
                </a>
              </li>
              <li>
                <a href="#contato-privacidade" className="hover:text-blue-600 underline">
                  5. Contato para Privacidade
                </a>
              </li>
            </ul>
          </div>

          {/* 1. Política de Privacidade */}
          <div id="politica-privacidade" className="mb-12 scroll-mt-24">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
              SEÇÃO 1
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Política de Privacidade</h2>
            <p className="text-gray-700 leading-relaxed mb-4">
              A Eros Sistemas é comprometida com a proteção de sua privacidade. Esta política descreve como coletamos, 
              utilizamos e protegemos seus dados pessoais.
            </p>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Dados Coletados</h3>
                <p>
                  Coletamos informações necessárias para fornecer nossos serviços, incluindo:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                  <li>Dados de identificação (nome, email, telefone)</li>
                  <li>Informações empresariais (razão social, CNPJ)</li>
                  <li>Dados de uso e interação com o sistema</li>
                  <li>Registros de comunicação e suporte</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Finalidade da Coleta</h3>
                <p>
                  Seus dados são utilizados para:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                  <li>Prestar suporte técnico e comercial</li>
                  <li>Melhorar nossos produtos e serviços</li>
                  <li>Cumprir obrigações legais e fiscais</li>
                  <li>Comunicações sobre atualizações e novidades</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Proteção de Dados</h3>
                <p>
                  Utilizamos medidas técnicas e organizacionais para proteger seus dados contra acesso não autorizado, 
                  alteração, divulgação ou destruição.
                </p>
              </div>
            </div>
          </div>

          {/* 2. Uso de Dados */}
          <div id="uso-dados" className="mb-12 scroll-mt-24">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
              SEÇÃO 2
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Uso de Dados</h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Compartilhamento</h3>
                <p>
                  Não compartilhamos seus dados com terceiros sem seu consentimento, exceto quando exigido por lei ou 
                  para prestação de serviços (parceiros de integração, provedores de hospedagem).
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Retenção</h3>
                <p>
                  Mantemos seus dados pelo tempo necessário para prestar nossos serviços e cumprir obrigações legais. 
                  Após esse período, os dados são deletados de forma segura.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Cookies e Rastreamento</h3>
                <p>
                  Utilizamos cookies para melhorar a experiência do usuário. Você pode controlar as preferências de cookies 
                  nas configurações do seu navegador.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Dados de Terceiros</h3>
                <p>
                  Se você compartilha dados de terceiros através do Eros, é responsável por obter o consentimento necessário 
                  dessas pessoas.
                </p>
              </div>
            </div>
          </div>

          {/* 3. LGPD */}
          <div id="lgpd" className="mb-12 scroll-mt-24">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
              SEÇÃO 3
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">LGPD (Lei Geral de Proteção de Dados)</h2>
            <div className="space-y-4 text-gray-700">
              <p>
                A Eros Sistemas está em conformidade com a Lei Geral de Proteção de Dados (Lei 13.709/2018 - LGPD) e 
                reconhece os seguintes direitos dos titulares de dados:
              </p>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Seus Direitos</h3>
                <ul className="list-disc list-inside space-y-1 text-gray-600">
                  <li><strong>Direito de acesso:</strong> Solicitar confirmação sobre seus dados armazenados</li>
                  <li><strong>Direito de correção:</strong> Corrigir dados incorretos ou incompletos</li>
                  <li><strong>Direito de exclusão:</strong> Solicitar remoção de seus dados ("direito ao esquecimento")</li>
                  <li><strong>Direito de oposição:</strong> Objetar ao processamento de dados em determinadas situações</li>
                  <li><strong>Direito à portabilidade:</strong> Receber seus dados em formato estruturado</li>
                  <li><strong>Direito de revogação de consentimento:</strong> Retirar consentimento a qualquer momento</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Encarregado de Dados</h3>
                <p>
                  Para exercer seus direitos ou tirar dúvidas sobre privacidade, entre em contato através dos canais 
                  listados na Seção 5.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Transferência Internacional</h3>
                <p>
                  Nossos dados são armazenados no Brasil. Transferências internacionais seguem regulações LGPD e GDPR 
                  quando aplicável.
                </p>
              </div>
            </div>
          </div>

          {/* 4. Termos de Uso */}
          <div id="termos-uso" className="mb-12 scroll-mt-24">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
              SEÇÃO 4
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Termos de Uso</h2>
            <div className="space-y-4 text-gray-700">
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Aceitação dos Termos</h3>
                <p>
                  Ao utilizar os serviços da Eros Sistemas, você concorda com todos os termos e condições descritos neste 
                  documento.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Uso Autorizado</h3>
                <p>
                  Você concorda em usar o Eros Sistemas apenas para fins legais e legítimos. É proibido:
                </p>
                <ul className="list-disc list-inside mt-2 space-y-1 text-gray-600">
                  <li>Usar o sistema para atividades ilegais ou prejudiciais</li>
                  <li>Tentar contornar medidas de segurança</li>
                  <li>Compartilhar credenciais sem autorização</li>
                  <li>Coletar dados não autorizados</li>
                  <li>Causar danos ao sistema ou a outros usuários</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Responsabilidade</h3>
                <p>
                  A Eros Sistemas oferece o sistema no estado em que se encontra. Não nos responsabilizamos por danos 
                  indiretos, incidentais ou consequentes resultantes do uso do sistema.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Propriedade Intelectual</h3>
                <p>
                  Todo conteúdo, design e código do Eros Sistemas são propriedade da Eros Sistemas e protegidos por lei. 
                  Sua reprodução sem autorização é proibida.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">Modificações e Rescisão</h3>
                <p>
                  A Eros Sistemas se reserva o direito de modificar ou descontinuar serviços com aviso prévio. O acesso 
                  pode ser suspenso por violação destes termos.
                </p>
              </div>
            </div>
          </div>

          {/* 5. Contato para Privacidade */}
          <div id="contato-privacidade" className="mb-12 scroll-mt-24">
            <div className="inline-block px-3 py-1 bg-blue-100 text-blue-700 text-xs font-semibold rounded mb-3">
              SEÇÃO 5
            </div>
            <h2 className="text-3xl font-semibold text-gray-900 mb-4">Contato para Privacidade</h2>
            <p className="text-gray-700 leading-relaxed mb-6">
              Tem dúvidas sobre nossa política de privacidade? Quer exercer seus direitos? Entre em contato através 
              dos canais abaixo:
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-lg bg-blue-100 grid place-items-center">
                    <MessageCircle className="size-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">WhatsApp</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">Para questões rápidas</p>
                <a href="https://wa.me/5517991924837" className="text-blue-600 hover:text-blue-700 font-medium">
                  (17) 99192-4837
                </a>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-lg bg-blue-100 grid place-items-center">
                    <Mail className="size-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Email</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">Para solicitações formais</p>
                <a href="mailto:privacidade@erossistemas.com.br" className="text-blue-600 hover:text-blue-700 font-medium break-all">
                  privacidade@erossistemas.com.br
                </a>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-lg bg-blue-100 grid place-items-center">
                    <Phone className="size-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Telefone</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">Atendimento comercial</p>
                <a href="tel:+5517991924837" className="text-blue-600 hover:text-blue-700 font-medium">
                  (17) 99192-4837
                </a>
              </div>
              <div className="p-6 border border-gray-200 rounded-xl hover:border-blue-400 hover:bg-blue-50/40 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className="size-10 rounded-lg bg-blue-100 grid place-items-center">
                    <Mail className="size-5 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Suporte Geral</h3>
                </div>
                <p className="text-sm text-gray-600 mb-2">Qualquer dúvida sobre o sistema</p>
                <a href="mailto:contato@erossistemas.com.br" className="text-blue-600 hover:text-blue-700 font-medium break-all">
                  contato@erossistemas.com.br
                </a>
              </div>
            </div>
          </div>

          {/* Aviso Final */}
          <div className="mt-12 p-6 bg-gray-50 border border-gray-200 rounded-xl">
            <p className="text-sm text-gray-600">
              <strong>Nota:</strong> Esta política pode ser atualizada periodicamente. Verificamos seu email cadastrado 
              para notificar mudanças significativas. Ao continuar usando o Eros Sistemas após atualizações, você concorda 
              com os novos termos.
            </p>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
