import type { Metadata } from 'next';
import { getPublicSiteUrl } from '@/lib/siteUrl';

const BASE = getPublicSiteUrl();

export const metadata: Metadata = {
  title: 'Política de Privacidade',
  description:
    'Como o Portal Cerrado coleta, usa e protege os dados de quem navega no site.',
  alternates: { canonical: `${BASE}/privacidade` },
};

export default function PrivacidadePage() {
  return (
    <div className="bg-canvas py-14">
      <div className="container-editorial max-w-4xl">
        <section className="border-y-2 border-charcoal">
          <div className="border-b border-black/10 py-8 sm:py-12">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-gold-deep">
              Privacidade e dados pessoais
            </p>
            <h1 className="mt-4 font-display text-5xl font-black leading-none tracking-tight sm:text-7xl">
              Política de Privacidade
            </h1>
          </div>
          <div className="content-page py-8 sm:py-12">
            <p>
              Esta política explica, conforme a Lei Geral de Proteção de Dados (Lei 13.709/2018),
              como o Portal Cerrado trata dados pessoais de visitantes e de quem entra em contato.
              Última atualização: dezembro de 2026.
            </p>
            <h2>Quem é o controlador</h2>
            <p>
              Portal Cerrado — [RAZÃO SOCIAL E CNPJ A PREENCHER]. Contato do encarregado pelo
              tratamento de dados (DPO): contato@portalcerrado.com.br.
            </p>
            <h2>Dados que tratamos e para quê</h2>
            <ul>
              <li>
                <strong>Estatísticas de acesso:</strong> página visitada, página de origem (sem
                parâmetros), tipo de dispositivo (celular, tablet ou computador), tempo na página
                e, quando disponível, cidade e país aproximados. Finalidade: entender o uso do
                portal e melhorar o conteúdo. Base legal: legítimo interesse (art. 7º, IX).
              </li>
              <li>
                <strong>Endereço IP:</strong> usado de forma temporária apenas para limitar
                requisições abusivas (segurança) e para estimar cidade e país com uma base de
                localização que roda no nosso próprio servidor. O IP não é gravado junto às
                estatísticas e não é enviado a terceiros. Base legal: legítimo interesse
                (segurança e prevenção a fraudes).
              </li>
              <li>
                <strong>Contato:</strong> e-mail e mensagem enviados voluntariamente, usados só
                para responder. Base legal: execução de procedimentos preliminares a pedido do
                titular (art. 7º, V) ou consentimento.
              </li>
              <li>Não coletamos dados pessoais sensíveis nem de crianças de forma intencional.</li>
            </ul>
            <h2>Cookies e rastreadores</h2>
            <p>
              O portal não usa cookies de publicidade nem de perfilamento. As estatísticas acima
              são coletadas pelo próprio portal, sem ferramentas de terceiros. Se isso mudar,
              pediremos seu consentimento antes.
            </p>
            <h2>Compartilhamento</h2>
            <p>
              Não vendemos dados pessoais. Os dados ficam em infraestrutura de hospedagem
              contratada para operar o portal (operador), sob obrigação de segurança e
              confidencialidade. Podemos compartilhar dados quando exigido por lei ou ordem
              judicial.
            </p>
            <h2>Por quanto tempo guardamos</h2>
            <p>
              Estatísticas de acesso são mantidas por até 30 dias. Mensagens de contato, pelo
              tempo necessário para atendimento e obrigações legais.
            </p>
            <h2>Seus direitos</h2>
            <p>
              Nos termos do art. 18 da LGPD, você pode pedir confirmação do tratamento, acesso,
              correção, anonimização, eliminação, portabilidade, informação sobre compartilhamento
              e revogação de consentimento, pelo e-mail contato@portalcerrado.com.br. Respondemos
              em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados
              (ANPD).
            </p>
            <h2>Segurança</h2>
            <p>
              Usamos conexão criptografada (HTTPS), controle de acesso e limitação de requisições
              para proteger os dados.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
