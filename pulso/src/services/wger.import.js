// Lê a API pública da wger.de (https://wger.de/api/v2/) e reduz cada exercício ao que o site usa.
// Cada exercício, imagem e vídeo traz a sua licença e o autor: guardamos tudo para a atribuição.
export const WGER = 'https://wger.de';
const UA = 'pulso-demo/1.0 (site de demonstração)';

// Material que existe numa casa (ids da wger)
export const EQUIPMENT = {
  7: 'Peso do corpo',
  4: 'Tapete',
  8: 'Banco ou cadeira',
  3: 'Halteres',
  11: 'Elástico',
  10: 'Kettlebell',
  5: 'Bola de pilates',
  6: 'Barra de elevações',
};

export const MUSCLES = {
  Biceps: 'Bíceps', Shoulders: 'Ombros', 'Serratus anterior': 'Serrátil', Chest: 'Peito', Triceps: 'Tríceps',
  Abs: 'Abdominais', Calves: 'Gémeos', Glutes: 'Glúteos', Traps: 'Trapézio', Quads: 'Quadríceps',
  Hamstrings: 'Isquiotibiais', Lats: 'Dorsais', Brachialis: 'Braquial', Obliques: 'Oblíquos', Soleus: 'Sóleo',
};

export const CATEGORIES = { Abs: 'Abdominais', Arms: 'Braços', Back: 'Costas', Calves: 'Gémeos', Cardio: 'Cardio', Chest: 'Peito', Legs: 'Pernas', Shoulders: 'Ombros' };

// Exercícios sem material registado: só entram os de peso do corpo, não as máquinas de ginásio
const BODYWEIGHT = /(squat|lunge|plank|push[- ]?up|crunch|sit[- ]?up|burpee|jumping jack|mountain climber|high knee|bridge|superman|bird ?dog|dead ?bug|wall sit|step[- ]?up|calf raise|leg raise|flutter|hollow|v-?up|russian twist|bear crawl|inchworm|skater|squat jump|glute|donkey kick|fire hydrant|stretch|yoga|jog|march)/i;
const MACHINE = /(machine|máquina|cable|smith|barbell|lat |pulldown|leg press|rack|sled|treadmill|bike|bicicleta|rower|\bez\b|\bsz\b|trx|rings|captain|foam roller|com rolo|medicine ball|multipress)/i;

const LICENSE_URL = {
  1: 'https://creativecommons.org/licenses/by-sa/3.0/',
  2: 'https://creativecommons.org/licenses/by-sa/4.0/',
  3: 'https://creativecommons.org/publicdomain/zero/1.0/',
  4: 'https://creativecommons.org/licenses/by/4.0/',
  5: 'https://opendatacommons.org/licenses/odbl/',
};
const LICENSE_NAME = { 1: 'CC BY-SA 3.0', 2: 'CC BY-SA 4.0', 3: 'CC0 1.0', 4: 'CC BY 4.0', 5: 'ODbL' };
export const license = (id) => ({ name: LICENSE_NAME[id] ?? 'Ver na wger.de', url: LICENSE_URL[id] ?? `${WGER}/` });

const entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
const plain = (html = '') =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z#0-9]+;/gi, (e) => entities[e] ?? ' ')
    .replace(/\s+/g, ' ')
    .trim();

// A descrição vem em HTML: guardamos só texto, em passos quando é uma lista
function steps(html = '') {
  const items = [...html.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)].map((m) => plain(m[1])).filter(Boolean);
  if (items.length) return items.slice(0, 8);
  const text = plain(html);
  return text ? text.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ])/).slice(0, 6) : [];
}

const author = (item) => (item.license_author || item.author_history?.join(', ') || '').trim() || 'contribuidores da wger';

export function reduce(x) {
  const en = x.translations.find((t) => t.language === 2);
  const pt = x.translations.find((t) => t.language === 7);
  const main = pt ?? en;
  if (!main?.name) return null;
  const equipment = x.equipment.map((e) => e.id);
  const home = equipment.length ? equipment.every((id) => EQUIPMENT[id]) : BODYWEIGHT.test(en?.name ?? main.name) && !MACHINE.test(en?.name ?? main.name);
  if (!home || MACHINE.test(`${en?.name ?? ''} ${main.name}`)) return null;
  const textOf = (t) => steps(t?.description);
  const useSteps = textOf(main).length ? main : en;
  return {
    id: x.id,
    name: main.name.trim(),
    nameEn: en?.name?.trim() ?? '',
    lang: main === pt ? 'pt' : 'en',
    steps: textOf(useSteps),
    stepsLang: useSteps === pt ? 'pt' : 'en',
    category: CATEGORIES[x.category?.name] ?? x.category?.name ?? '',
    muscles: x.muscles.map((m) => MUSCLES[m.name_en] ?? m.name_en ?? m.name).filter(Boolean),
    musclesSecondary: x.muscles_secondary.map((m) => MUSCLES[m.name_en] ?? m.name_en ?? m.name).filter(Boolean),
    equipment: equipment.length ? equipment : [7],
    license: { ...license(main.license ?? x.license?.id), author: author(main) },
    images: x.images
      .filter((i) => !i.is_ai_generated)
      .sort((a, b) => b.is_main - a.is_main)
      .slice(0, 3)
      .map((i) => ({ id: i.id, url: i.image, license: { ...license(i.license), author: author(i) } })),
    videos: x.videos
      .sort((a, b) => b.is_main - a.is_main)
      .slice(0, 1)
      .map((v) => ({ id: v.id, url: v.video, width: v.width, height: v.height, duration: Math.round(Number(v.duration) || 0), license: { ...license(v.license), author: author(v) } })),
    url: `${WGER}/exercise/${x.id}/view-base`,
  };
}

export async function fetchHomeExercises({ timeoutMs = 60000 } = {}) {
  const res = await fetch(`${WGER}/api/v2/exerciseinfo/?format=json&limit=1200`, {
    headers: { 'User-Agent': UA, Accept: 'application/json' },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`wger respondeu ${res.status}`);
  const { results } = await res.json();
  const exercises = results.map(reduce).filter(Boolean).sort((a, b) => a.id - b.id);
  return { fetchedAt: new Date().toISOString(), source: `${WGER}/api/v2/exerciseinfo/`, exercises };
}
