/**
 * Política de Privacidade da Circuito Verão.
 *
 * Base: a política da Meia de Curitiba (PDF da organização, 18/11/2026),
 * ajustada ao que este site faz, conferido no código:
 * - o formulário de contato (components/blocks/ContactForm.tsx), que grava
 *   uma oportunidade no CRM;
 * - a inscrição é feita no Ticket Sports; os `utm_*` da visita ficam na
 *   sessão do navegador (cverao27-utms) e vão junto no link de inscrição
 *   (components/analytics/UtmForwarder.tsx);
 * - medição com Vercel Analytics (sem cookie) e, SÓ COM ACEITE no aviso de
 *   cookies, Google Analytics, Microsoft Clarity e Pixel da Meta;
 * - formulário comercial em /marcas (oportunidades no CRM).
 *
 * Antes de ligar uma ferramenta ou formulário novo, atualize esta lista e a
 * data — a página precisa descrever o que o site faz.
 */

export const privacyEmail = "contato@thomeesantos.com.br";

export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "h"; text: string }
  | { type: "list"; items: string[] }
  | { type: "address"; lines: string[] };

export type PolicySection = { id: string; title: string; blocks: PolicyBlock[] };

export const privacyPolicy = {
  intro: {
    eyebrow: "LGPD",
    title: "Política de privacidade",
    description:
      "Como a Thome & Santos coleta, usa, guarda e protege os dados de quem visita o site do Circuito Verão ou fala com a organização.",
  },
  lastUpdated: "10 de dezembro de 2026",
  lead: "Esta política explica como a Thome & Santos Eventos Esportivos coleta, usa, guarda e protege os dados pessoais de quem visita o site do Circuito Verão, fala com a organização pelo formulário de contato ou se inscreve na prova, de acordo com a Lei Geral de Proteção de Dados (Lei 13.709/2018, LGPD).",
  sections: [
    {
      id: "responsavel",
      title: "Quem é o responsável pelos seus dados",
      blocks: [
        {
          type: "address",
          lines: [
            "THOME SANTOS LTDA (Thome & Santos Eventos Esportivos)",
            "CNPJ 07.472.793/0001-90",
            "Rua Imaculada Conceição, 785, Prado Velho, Curitiba, PR, CEP 80215-182",
            `Contato para privacidade: ${privacyEmail}`,
          ],
        },
      ],
    },
    {
      id: "dados",
      title: "Quais dados coletamos",
      blocks: [
        { type: "h", text: "Dados que você nos informa" },
        {
          type: "list",
          items: [
            "Formulário de contato: nome, e-mail, WhatsApp (se você informar), o assunto e a mensagem.",
            "Inscrição na prova: é feita no Ticket Sports, plataforma de inscrição parceira, que coleta os dados necessários (nome, documento, data de nascimento, contato, endereço, modalidade, tamanho de camiseta e respostas do questionário) e os compartilha conosco para a organização do evento.",
          ],
        },
        { type: "h", text: "Dados coletados automaticamente" },
        {
          type: "list",
          items: [
            "Parâmetros de campanha da visita (utm), quando você chega por um anúncio ou link de divulgação: ficam guardados na sessão do seu navegador e vão junto no link de inscrição do Ticket Sports, para sabermos qual campanha trouxe a inscrição. Eles identificam a campanha, não você.",
            "Medição sem identificação (Vercel Analytics): página visitada, de onde o acesso veio, país e cidade aproximados, tipo de aparelho e navegador. Não usa cookies e não guarda o seu endereço IP.",
          ],
        },
      ],
    },
    {
      id: "finalidades",
      title: "Para que usamos seus dados",
      blocks: [
        {
          type: "list",
          items: [
            "Responder ao seu contato.",
            "Organizar a prova: inscrição, retirada de kit, cronometragem, resultados, comunicação sobre o evento e atendimento.",
            "Saber quais campanhas trazem inscrições e quantas pessoas visitam o site, para melhorar os dois.",
            "Cumprir obrigações legais e regulatórias e nos defender em processos.",
          ],
        },
      ],
    },
    {
      id: "bases-legais",
      title: "Bases legais (art. 7º da LGPD)",
      blocks: [
        {
          type: "list",
          items: [
            "Consentimento: cookies de medição e de publicidade, pedidos no aviso de cookies.",
            "Procedimentos preliminares a pedido do titular e legítimo interesse: responder à mensagem que você mandou pelo formulário de contato.",
            "Execução de contrato: dados da inscrição e da participação na prova.",
            "Legítimo interesse: medição sem identificação, atribuição de campanhas, segurança do site e prevenção de fraudes, sempre respeitando seus direitos.",
            "Cumprimento de obrigação legal: guarda de registros exigida por lei.",
          ],
        },
      ],
    },
    {
      id: "compartilhamento",
      title: "Com quem compartilhamos",
      blocks: [
        { type: "p", text: "Não vendemos seus dados. Compartilhamos apenas o necessário com:" },
        {
          type: "list",
          items: [
            "O Ticket Sports, plataforma de inscrição e pagamento da prova.",
            "Empresas de tecnologia que nos ajudam a operar: hospedagem do site (Vercel), hospedagem do nosso sistema de gestão de contatos (Hostinger), envio de e-mails (Brevo) e WhatsApp.",
            "Patrocinadores e parceiros oficiais, somente quando você autorizar expressamente.",
            "Autoridades públicas, quando a lei exigir.",
          ],
        },
        {
          type: "p",
          text: "Alguns desses fornecedores guardam dados fora do Brasil. Nesses casos exigimos que sigam padrões de proteção compatíveis com a LGPD.",
        },
      ],
    },
    {
      id: "retencao",
      title: "Por quanto tempo guardamos",
      blocks: [
        {
          type: "list",
          items: [
            "Mensagens do formulário de contato: até 24 meses depois do envio, ou até você pedir a exclusão.",
            "Dados de inscrição: pelo prazo necessário para a prova e pelos prazos legais de guarda.",
            "Parâmetros de campanha, no seu navegador: até você fechar a aba (ficam só na sessão).",
            "Medição sem identificação: o código temporário de cada acesso é descartado em 24 horas; ficam apenas os números somados.",
          ],
        },
      ],
    },
    {
      id: "cookies",
      title: "Cookies e armazenamento no navegador",
      blocks: [
        {
          type: "p",
          text: "Os cookies essenciais guardam só a sua escolha no aviso de cookies. Os de medição (Google Analytics e Microsoft Clarity) e os de publicidade (Pixel da Meta) só são ativados se você aceitar no aviso, e você pode mudar a escolha a qualquer momento. Além disso, a sessão do navegador guarda os parâmetros de campanha descritos no item 2, usados apenas para atribuir a inscrição. Você pode apagar tudo limpando os dados do site nas configurações do navegador.",
        },
      ],
    },
    {
      id: "direitos",
      title: "Seus direitos",
      blocks: [
        { type: "p", text: "Pela LGPD você pode, a qualquer momento:" },
        {
          type: "list",
          items: [
            "Confirmar se tratamos seus dados e ter acesso a eles.",
            "Corrigir dados incompletos ou desatualizados.",
            "Pedir anonimização, bloqueio ou exclusão de dados desnecessários.",
            "Pedir a portabilidade dos dados.",
            "Saber com quem compartilhamos seus dados.",
            "Retirar o consentimento e pedir a exclusão dos dados tratados com base nele.",
            "Se opor a tratamentos feitos com base no legítimo interesse.",
          ],
        },
        {
          type: "p",
          text: `Para exercer seus direitos, escreva para ${privacyEmail}. Respondemos em até 15 dias. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).`,
        },
      ],
    },
    {
      id: "seguranca",
      title: "Segurança",
      blocks: [
        {
          type: "p",
          text: "Usamos medidas técnicas e administrativas para proteger seus dados contra acesso não autorizado, perda ou vazamento, como conexão segura (HTTPS), acesso restrito por senha e fornecedores com padrões de segurança reconhecidos.",
        },
      ],
    },
    {
      id: "menores",
      title: "Menores de idade",
      blocks: [
        {
          type: "p",
          text: "Inscrições de menores de 18 anos só são aceitas com autorização do responsável legal, conforme o regulamento da prova.",
        },
      ],
    },
    {
      id: "imagem",
      title: "Imagem",
      blocks: [
        {
          type: "p",
          text: "Fotos e vídeos feitos durante o evento podem ser usados na divulgação da prova, nos termos do regulamento aceito na inscrição.",
        },
      ],
    },
    {
      id: "mudancas",
      title: "Mudanças nesta política",
      blocks: [
        {
          type: "p",
          text: "Podemos atualizar esta política. A data da última atualização fica sempre no topo desta página.",
        },
      ],
    },
  ] satisfies PolicySection[],
};

/** Aviso de cookies (components/analytics/CookieBanner.tsx). */
export const cookieBanner = {
  title: "Cookies no Circuito Verão",
  text: "Usamos cookies de medição (Google Analytics e Microsoft Clarity) e de publicidade (Pixel da Meta) para entender o site e mostrar anúncios do circuito. Eles só ligam se você aceitar. Saiba mais na",
  linkLabel: "Política de Privacidade",
  detailsLegend: "Escolha quais cookies aceitar",
  categories: {
    essential: { label: "Essenciais", text: "Fazem o site funcionar e guardam esta escolha. Sempre ativos." },
    analytics: { label: "Medição", text: "Google Analytics e Microsoft Clarity: como o site é usado, para melhorá-lo." },
    marketing: { label: "Publicidade", text: "Pixel da Meta: resultados dos anúncios e anúncios para quem já visitou." },
  },
  acceptAll: "Aceitar todos",
  rejectAll: "Recusar",
  customize: "Personalizar",
  save: "Salvar escolhas",
};
