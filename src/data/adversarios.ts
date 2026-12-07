// Escudos dos adversários, pelo nome usado nos jogos (edicoes.ts).
// Para um adversário novo: salve o escudo sem fundo em /public/img/adversarios e acrescente aqui.

const escudos: Record<string, string> = {
  "Coringas do Brioli": "/img/adversarios/coringas-do-brioli.webp",
  Namoral: "/img/adversarios/namoral.webp",
  "Vasco da Brahma": "/img/adversarios/vasco-da-brahma.webp",
  Pipizudos: "/img/adversarios/pipizudos.webp",
};

export function escudoDe(adversario: string) {
  return escudos[adversario];
}
