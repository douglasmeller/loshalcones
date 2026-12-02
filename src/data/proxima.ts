// Próxima Meller Cup. Quando a data for confirmada, preencha "dataConfirmada"
// (AAAA-MM-DD) e a página passa a mostrar só ela.
// "elenco" lista os convocados, na ordem das posições: "jogador" é o slug de jogadores.ts.
// Depois do torneio, mova o elenco para uma edição nova em edicoes.ts.

import { arenaFerrari } from "./clube";

export type Convocacao = { jogador: string; numero: number; posicoes: string[]; apelido?: string };

export const proxima = {
  nome: "3ª Meller Cup",
  ano: 2026,
  datasPossiveis: ["2026-11-28", "2026-12-05"],
  dataConfirmada: "2026-12-05" as string | null,
  local: arenaFerrari as string | null,
  elenco: [
    { jogador: "falaschi", numero: 12, posicoes: ["Goleiro"] },
    { jogador: "diogo-s", numero: 99, posicoes: ["Zaga"] },
    { jogador: "douglas", numero: 4, posicoes: ["Zaga"] },
    { jogador: "sacoman", numero: 67, posicoes: ["Zaga"] },
    { jogador: "guiradinho", numero: 14, posicoes: ["Ala Esquerda"] },
    { jogador: "joao-g", numero: 17, posicoes: ["Ala Esquerda"] },
    { jogador: "gustavo", numero: 7, posicoes: ["Ala Direita", "Meia Defensivo"] },
    { jogador: "gringo", numero: 3, posicoes: ["Ala Direita"] },
    { jogador: "rafael", numero: 6, posicoes: ["Meia Defensivo"] },
    { jogador: "renan-bicudo", numero: 30, posicoes: ["Meia Central"] },
    { jogador: "ricardo", numero: 8, posicoes: ["Meia Central"], apelido: "R.Guirado" },
    { jogador: "morrone", numero: 9, posicoes: ["Meia Ofensivo"] },
    { jogador: "guizao", numero: 22, posicoes: ["Meia Ofensivo"] },
    { jogador: "lucas-guirado", numero: 10, posicoes: ["Ataque"], apelido: "Guirado" },
    { jogador: "galego", numero: 11, posicoes: ["Ataque"] },
  ] as Convocacao[],
};
