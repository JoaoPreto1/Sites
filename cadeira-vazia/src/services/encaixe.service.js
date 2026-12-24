import { MEIO_DIA } from '../config/site.js';
import { diaSemana, doDia, duracao, minutos } from '../utils/tempo.js';

// Diz se uma pessoa em espera cabe numa hora livre. Devolve null se cabe, ou o motivo se não cabe.
export function motivoParaNaoCaber(vaga, pedido, { agora, servico, marcacao = null, outras = [] }) {
  const tem = duracao(vaga.inicio, vaga.fim);
  if (servico.duracao > tem) return `Precisa de ${servico.duracao} minutos e só há ${tem}`;
  if (!pedido.dias.includes(diaSemana(vaga.inicio))) return 'Não pode nesse dia da semana';
  const m = doDia(vaga.inicio);
  if (pedido.periodo === 'manha' && m >= MEIO_DIA) return 'Só pode de manhã';
  if (pedido.periodo === 'tarde' && m < MEIO_DIA) return 'Só pode à tarde';
  if (minutos(vaga.inicio) - minutos(agora) < pedido.avisoMin) return 'Precisa de saber com mais tempo';
  if (marcacao && marcacao.inicio <= vaga.inicio) return 'Já tem uma hora mais cedo';
  const fim = minutos(vaga.inicio) + servico.duracao;
  if (outras.some((o) => o.id !== marcacao?.id && minutos(o.inicio) < fim && minutos(o.fim) > minutos(vaga.inicio))) return 'Já tem outra marcação a essa hora';
  return null;
}
