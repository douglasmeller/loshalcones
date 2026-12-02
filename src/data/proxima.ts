// Próxima Meller Cup. Quando a data for confirmada, preencha "dataConfirmada"
// (AAAA-MM-DD) e a página passa a mostrar só ela.
// "elenco" lista os convocados, na ordem das posições: "jogador" é o slug de jogadores.ts.
// O número fica aqui, por edição: o mesmo jogador pode ter usado outro número antes.
// Depois do torneio, mova o elenco para uma edição nova em edicoes.ts.

import { arenaFerrari } from "./clube";

export type Convocacao = { jogador: string; numero: number; posicoes: string[]; apelido?: string };
export type JogoMarcado = { rodada: string; hora: string; adversario: string };
export type Arte = { src: string; alt: string; largura: number; altura: number };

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
    { jogador: "gringo", numero: 3, posicoes: ["Ala Direita"] },
    { jogador: "rafael", numero: 6, posicoes: ["Meia Defensivo"] },
    { jogador: "renan-bicudo", numero: 30, posicoes: ["Meia Central"] },
    { jogador: "ricardo", numero: 8, posicoes: ["Meia Central"], apelido: "R.Guirado" },
    { jogador: "morrone", numero: 9, posicoes: ["Meia Ofensivo"] },
    { jogador: "guizao", numero: 22, posicoes: ["Meia Ofensivo"] },
    { jogador: "lucas-guirado", numero: 10, posicoes: ["Ataque"], apelido: "Guirado" },
    { jogador: "galego", numero: 11, posicoes: ["Ataque"] },
  ] as Convocacao[],
  // Só a fase de grupos é certa. Semifinal e final dependem da classificação.
  fase: "Fase de grupos · Grupo B · Campo B",
  jogos: [
    { rodada: "1ª rodada", hora: "08:00", adversario: "Coringas do Brioli" },
    { rodada: "2ª rodada", hora: "08:40", adversario: "Namoral" },
    { rodada: "6ª rodada", hora: "11:20", adversario: "Vasco da Brahma" },
  ] as JogoMarcado[],
  artes: [
    {
      src: "/img/meller-cup-2026/confrontos.webp",
      alt: "Arte dos confrontos do Los Halcones na fase de grupos da Meller Cup 2026: 08:00 contra Coringas do Brioli, 08:40 contra Namoral e 11:20 contra Vasco da Brahma.",
      largura: 1440,
      altura: 1800,
    },
    {
      src: "/img/meller-cup-2026/tabela-1.webp",
      alt: "Tabela de jogos da 3ª Meller Cup, parte 1: rodadas 1 a 3 dos grupos A e B, sábado 05/12/26 na Arena Ferrari.",
      largura: 1440,
      altura: 1800,
    },
    {
      src: "/img/meller-cup-2026/tabela-2.webp",
      alt: "Tabela de jogos da 3ª Meller Cup, parte 2: rodadas 4 a 6, semifinais às 12:10 e grande final às 13:05.",
      largura: 1440,
      altura: 1800,
    },
  ] as Arte[],
};
