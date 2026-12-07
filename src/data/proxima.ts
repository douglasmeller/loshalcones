// Próxima Meller Cup. Quando a data for confirmada, preencha "dataConfirmada"
// (AAAA-MM-DD) e a página passa a mostrar só ela.
// "elenco" lista os convocados, na ordem das posições: "jogador" é o slug de jogadores.ts.
// O número fica aqui, por edição: o mesmo jogador pode ter usado outro número antes.
// Depois do torneio, mova o elenco para uma edição nova em edicoes.ts.

export type Convocacao = { jogador: string; numero: number; posicoes: string[]; apelido?: string };
export type JogoMarcado = { rodada: string; hora: string; adversario: string };
export type Arte = { src: string; alt: string; largura: number; altura: number };

// A 3ª Meller Cup (05/12/2026) já foi jogada e está em edicoes.ts.
// Ainda não se sabe se nem quando haverá outra edição: enquanto não houver data,
// o site mostra "Aguardando o próximo desafio". Quando houver, troque o nome (ex: "4ª Meller Cup").
export const proxima = {
  nome: "Próximo desafio",
  ano: null as number | null,
  datasPossiveis: [] as string[],
  dataConfirmada: null as string | null,
  local: null as string | null,
  elenco: [] as Convocacao[],
  // Só a fase de grupos é certa antes do torneio. Semifinal e final dependem da classificação.
  fase: null as string | null,
  jogos: [] as JogoMarcado[],
  artes: [] as Arte[],
};
