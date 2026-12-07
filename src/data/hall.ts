// Camisas pesadas: os nomes que marcaram a história do clube.

export type Lenda = {
  jogador: string; // slug de jogadores.ts
  numero: number;
  titulo: string;
  feitos: string[];
};

export const camisasPesadas: Lenda[] = [
  {
    jogador: "silvarenga",
    numero: 17,
    titulo: "O MVP do título",
    feitos: [
      "2 gols na final do título (2ª Meller Cup)",
      "Artilheiro da 2ª Meller Cup",
      "MVP da 2ª Meller Cup",
      "Gol mais bonito da 2ª Meller Cup",
      "6 gols em 5 partidas pelo clube",
    ],
  },
  {
    jogador: "lucas-guirado",
    numero: 77,
    titulo: "O capitão",
    feitos: [
      "Maior artilheiro da história do clube: 18 gols",
      "Artilheiro da 3ª Meller Cup, com 8 gols",
      "Capitão do clube",
      "Levou o clube à sua primeira final, com 5 dos 7 gols da 1ª Meller Cup",
    ],
  },
  {
    jogador: "falaschi",
    numero: 12,
    titulo: "O paredão",
    feitos: [
      "Melhor goleiro da 2ª e da 3ª Meller Cup",
      "Jogador com mais minutos em campo pelo Halcones",
      "Esteve em campo em 100% do tempo de todas as partidas da 1ª e da 2ª Meller Cup",
    ],
  },
  {
    jogador: "miranda",
    numero: 7,
    titulo: "A lenda",
    feitos: ["3 jogos disputados", "1 vômito em campo", "Se aposentou no Halcones"],
  },
];
