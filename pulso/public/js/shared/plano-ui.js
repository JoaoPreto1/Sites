import { DIAS, alvoNaSemana, esc, fmtAlvo, seriesNaSemana, wgerImg } from '../utils.js';

const BLOCOS = { aquecimento: 'Aquecer', principal: 'Treino', alongar: 'Alongar' };

export const nomeDe = (exercicios, slug) => exercicios[slug]?.nome ?? slug;
export const imgDe = (exercicios, slug) => exercicios[slug]?.wger?.imagem ?? null;
export const linkDe = (exercicios, slug) => (exercicios[slug]?.wger ? `/exercicios/${exercicios[slug].wger.id}` : null);

// Séries × meta; com r (a semana do ritmo) já com a adaptação, a semana leve e a subida
export function dose(it, r = null) {
  if (it.series === 1 && !it.descanso) return fmtAlvo(it, alvoNaSemana(it, r));
  return `${seriesNaSemana(it, r)} × ${fmtAlvo(it, alvoNaSemana(it, r))}`;
}

// Um dia do plano só para ler (pré-visualização)
export function diaLeitura(dia, exercicios, minutos) {
  const linhas = (bloco, itens) =>
    bloco === 'principal'
      ? `<ul class="itens">${itens
          .map((it) => `<li class="it">${wgerImg(imgDe(exercicios, it.slug), '', '56px')}<div><p class="it__n">${linkDe(exercicios, it.slug) ? `<a href="${linkDe(exercicios, it.slug)}">${esc(nomeDe(exercicios, it.slug))}</a>` : esc(nomeDe(exercicios, it.slug))}</p><p class="it__s">${exercicios[it.slug]?.usa ? `Com ${esc(exercicios[it.slug].usa.toLowerCase())}` : esc(exercicios[it.slug]?.wger?.musculos?.slice(0, 2).join(' · ') ?? exercicios[it.slug]?.padrao ?? '')}</p></div><span class="it__d">${dose(it)}</span></li>`)
          .join('')}</ul>`
      : `<ul class="itens">${itens.map((it) => `<li class="it it--leve"><span>${esc(nomeDe(exercicios, it.slug))}</span><span class="it__d">${dose(it)}</span></li>`).join('')}</ul>`;
  return `<article class="dia-pl"><header class="dia-pl__cab"><h3>${esc(dia.titulo)}</h3><span class="dia-pl__d">${DIAS[dia.diaSemana]} · ${minutos} min</span></header>
  ${Object.entries(BLOCOS)
    .filter(([b]) => dia.blocos[b]?.length)
    .map(([b, t]) => `<p class="bloco-t">${t}</p>${linhas(b, dia.blocos[b])}`)
    .join('')}</article>`;
}

// Pede ao service worker para guardar as imagens do plano (para o treino abrir sem rede com imagens)
export function guardarImagens(exercicios) {
  const ids = Object.values(exercicios)
    .map((e) => e?.wger?.imagem)
    .filter(Boolean);
  const urls = ids.flatMap((id) => [`/img/wger/${id}-320.webp`]);
  navigator.serviceWorker?.controller?.postMessage({ tipo: 'guardar-imagens', urls });
}
