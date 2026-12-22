import { site } from './site';
import type { Pergunta } from './schema';

export const perguntas: Pergunta[] = [
  { p: 'Quem é Gustavo Scaciotti?', r: 'Gustavo Scaciotti é estrategista de tráfego pago e growth e fundador da Evoluze, assessoria de marketing estratégico em São Vicente/SP, na Baixada Santista. Tem mais de 15 anos em marketing e mais de 10 em tráfego pago.' },
  { p: 'O que é a Evoluze?', r: 'É a assessoria de marketing estratégico fundada por Gustavo Scaciotti. Une estratégia, tráfego pago e operação comercial. O site da empresa é evoluzemarketing.com.br.' },
  { p: 'Com quais canais de anúncio você trabalha?', r: 'Meta Ads (Instagram e Facebook) e Google Ads. O canal é escolhido pelo jeito que o seu cliente compra, não por preferência minha.' },
  { p: 'Para quem você trabalha?', r: 'Clínicas, consultórios, negócios premium e empresas de serviço nos EUA. Também ajudo gestores de tráfego e agências a escalar e a atender clientes em dólar.' },
  { p: 'Você garante faturamento, pacientes ou vendas?', r: 'Não. Resultado depende de mercado, verba, oferta e atendimento. O que eu entrego é método, operação e um número confiável para decidir.' },
  { p: 'Com quem eu falo no dia a dia?', r: 'Direto com o estrategista responsável pela conta, sem intermediário.' },
  { p: 'Como eu acompanho as campanhas?', r: 'Por relatório toda sexta e por contato direto. O relatório mostra o que entrou e quanto custou.' },
  { p: 'O que é o Método Convênio Zero?', r: 'É o método de Gustavo Scaciotti para clínicas e consultórios dependerem menos de convênio. Tem quatro etapas: Captação, Conversão, Acompanhamento e Escala.' },
  { p: 'Quanto custa a gestão de tráfego?', r: 'A proposta sai do diagnóstico, porque depende do que a conta precisa. A verba de anúncio é paga direto ao Google e ao Meta, separada da gestão.' },
  { p: 'Os anúncios de saúde respeitam as regras do conselho?', r: 'Toda campanha de odontologia é revisada contra as regras do CFO antes de ir ao ar. Cada conselho tem regra própria, e a palavra final é sempre dele.' },
  { p: 'Como falo com Gustavo Scaciotti?', r: site.whatsapp ? 'Pelo WhatsApp ou pelo Instagram @gustavo.scaciotti. Os links estão na página de contato.' : 'Pelo Instagram @gustavo.scaciotti ou pela página de contato deste site.' },
];
