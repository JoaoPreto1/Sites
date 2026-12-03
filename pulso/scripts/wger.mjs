// Descarrega da API pública da wger.de os exercícios que se fazem em casa e guarda uma cópia
// em src/data/wger.json (o site arranca com esta cópia e pode atualizá-la sozinho, ver WGER_SYNC).
// Uso: npm run wger
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fetchHomeExercises } from '../src/services/wger.import.js';

const out = fileURLToPath(new URL('../src/data/wger.json', import.meta.url));
const data = await fetchHomeExercises();
writeFileSync(out, JSON.stringify(data));
console.log(`${data.exercises.length} exercícios guardados (${data.exercises.filter((e) => e.images.length).length} com imagem, ${data.exercises.filter((e) => e.videos.length).length} com vídeo)`);
