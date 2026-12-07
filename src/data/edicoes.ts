// Cada torneio que o Halcones disputou. Para um torneio novo, copie um item e ajuste.
// "jogador" no elenco é o slug de jogadores.ts. "apelido" só precisa ser preenchido
// quando o jogador usou outro nome naquela edição.

import { arenaFerrari } from "./clube";
import type { Arte } from "./proxima";

export type Resultado = "campeao" | "vice" | "outro";

export type Jogo = {
  fase: string;
  adversario: string;
  golsPro: number;
  golsContra: number;
  observacao?: string;
  marcadores?: { jogador: string; gols: number }[];
};

export type Convocado = {
  jogador: string;
  numero?: number;
  gols?: number;
  apelido?: string;
  posicoes?: string[];
};

export type Edicao = {
  slug: string;
  nome: string;
  torneio: string;
  mes: string;
  ordem: number; // AAAAMM, usado para ordenar
  resultado: Resultado;
  resultadoTexto: string;
  uniforme: string;
  local?: string;
  corUniforme: string;
  // Foto do time. Sem foto, o site mostra o escudo no lugar.
  foto?: string;
  fotoTamanho?: { largura: number; altura: number }; // para abrir a foto em tela cheia
  fotoLegenda: string;
  resumo: string;
  jogos: Jogo[];
  avisoJogos?: string;
  // Totais da edição. Preencha quando nem todos os gols tiverem autor registrado no elenco.
  golsMarcados?: number;
  golsSofridos?: number;
  elenco: Convocado[];
  // Artes oficiais (tabela, confrontos), abertas em tela cheia na página da edição.
  artes?: Arte[];
  // Fotos extras da edição (abrem em tela cheia). Na legenda, cada quebra de linha vira um parágrafo.
  galeria?: { foto: string; legenda: string; largura: number; altura: number }[];
  // Prêmios individuais da edição ("jogador" é o slug de jogadores.ts).
  premios?: { premio: string; jogador: string }[];
};

export const edicoes: Edicao[] = [
  {
    slug: "1-meller-cup",
    nome: "1ª Meller Cup",
    torneio: "Meller Cup",
    mes: "Fevereiro de 2025",
    ordem: 202502,
    resultado: "vice",
    resultadoTexto: "Vice-campeão",
    uniforme: "Vermelho",
    corUniforme: "#c4161c",
    foto: "/fotos/meller-cup-fev-2025-time.jpg",
    fotoTamanho: { largura: 462, altura: 331 },
    fotoLegenda: "O elenco do Los Halcones, de vermelho, na 1ª Meller Cup.",
    resumo:
      "A estreia do clube. Em um único dia de jogos, o Halcones chegou à sua primeira final e terminou como vice-campeão. Lucas Guirado marcou 5 dos 7 gols do time.",
    jogos: [],
    avisoJogos: "Os placares desta edição se perderam.",
    elenco: [
      { jogador: "douglas", numero: 4, apelido: "D. Guirado" },
      { jogador: "guiradinho", numero: 14 },
      { jogador: "gringo", numero: 3 },
      { jogador: "euclides", numero: 33 },
      { jogador: "ricardo", numero: 10, gols: 1 },
      { jogador: "falaschi", numero: 12 },
      { jogador: "miranda", numero: 7, apelido: "Miranda" },
      { jogador: "joao-paulo", numero: 8 },
      { jogador: "enzo", numero: 11, gols: 1 },
      { jogador: "lucas-guirado", numero: 77, gols: 5 },
      { jogador: "joao", numero: 88 },
      { jogador: "will", numero: 28 },
    ],
    galeria: [
      {
        foto: "/fotos/meller-cup-fev-2025.webp",
        legenda: "O primeiro Los Halcones, de vermelho, com as medalhas de vice-campeão.",
        largura: 1600,
        altura: 904,
      },
    ],
  },
  {
    slug: "2-meller-cup",
    nome: "2ª Meller Cup",
    torneio: "Meller Cup",
    mes: "Julho de 2025",
    ordem: 202507,
    resultado: "campeao",
    resultadoTexto: "Campeão",
    uniforme: "Preto",
    local: arenaFerrari,
    corUniforme: "#111111",
    foto: "/fotos/meller-cup-jul-2025.jpg",
    fotoTamanho: { largura: 900, altura: 604 },
    fotoLegenda: "O Los Halcones de preto, campeão da Meller Cup, com a taça no meio do grupo.",
    resumo:
      "O primeiro título. De preto, o Halcones passou pelos Pipizudos no clássico da semifinal e venceu o Namoral na grande final. Silvarenga fez 2 gols na decisão e saiu como artilheiro, MVP, e com o prêmio de gol mais bonito. Falaschi foi eleito o melhor goleiro do torneio. O Halcones papou tudo e todos.",
    jogos: [
      { fase: "Semifinal", adversario: "Pipizudos", golsPro: 4, golsContra: 0, observacao: "Clássico" },
      {
        fase: "Final",
        adversario: "Namoral",
        golsPro: 3,
        golsContra: 2,
        marcadores: [{ jogador: "silvarenga", gols: 2 }],
      },
    ],
    avisoJogos: "Só a semifinal e a final foram registradas.",
    premios: [
      { premio: "Artilheiro", jogador: "silvarenga" },
      { premio: "MVP", jogador: "silvarenga" },
      { premio: "Gol mais bonito", jogador: "silvarenga" },
      { premio: "Melhor goleiro", jogador: "falaschi" },
    ],
    elenco: [
      { jogador: "douglas", numero: 4 },
      { jogador: "guiradinho", numero: 10, gols: 1 },
      { jogador: "luizin", numero: 8, gols: 1 },
      { jogador: "joao-lucas", numero: 55 },
      { jogador: "gringo", numero: 3 },
      { jogador: "samu", numero: 7 },
      { jogador: "silvarenga", numero: 17, gols: 6 },
      { jogador: "falaschi", numero: 12 },
      { jogador: "doug", numero: 11, gols: 3 },
      { jogador: "sacoman", numero: 5 },
      { jogador: "saulo", numero: 87 },
      { jogador: "bronzetti", numero: 9 },
      { jogador: "lucas-guirado", numero: 77, gols: 5 },
    ],
    galeria: [
      {
        foto: "/EuclidesTrofeu.jpeg",
        largura: 720,
        altura: 713,
        legenda:
          "Após a 1º Meller Cup, Euclides, aos seus 77 anos de idade, pendurou as chuteiras. Ao fim da 2ª Meller Cup, ele teve o privilégio de erguer a taça juntamente a Douglas, Guiradinho, Lucas Guirado e Doug. Seus netos, e seu filho.\nEuclides é o jogador mais velho a ter jogado pelo Los Halcones. Com 76 anos na época.",
      },
    ],
  },
  {
    slug: "3-meller-cup",
    nome: "3ª Meller Cup",
    torneio: "Meller Cup",
    mes: "Dezembro de 2026",
    ordem: 202612,
    resultado: "campeao",
    resultadoTexto: "Campeão",
    uniforme: "Vermelho e amarelo",
    local: arenaFerrari,
    corUniforme: "#c4161c",
    foto: "/img/meller-cup-2026/time-campeao.webp",
    fotoTamanho: { largura: 1200, altura: 961 },
    fotoLegenda: "O Los Halcones bicampeão da Meller Cup, com a taça e as medalhas.",
    resumo:
      "O bicampeonato. Invicto, o Halcones passou pela fase de grupos, atropelou os Pipizudos na semifinal e venceu o Coringas do Brioli por 2 a 0 na final. Guirado foi o artilheiro do torneio com 8 gols, Guiradinho foi o maior garçom e Falaschi foi eleito o melhor goleiro de novo.",
    jogos: [
      {
      fase: "Fase de grupos",
      adversario: "Coringas do Brioli",
      golsPro: 1,
      golsContra: 1,
      observacao: "Grupo B",
      marcadores: [{ jogador: "lucas-guirado", gols: 1 }],
    },
      {
      fase: "Fase de grupos",
      adversario: "Namoral",
      golsPro: 3,
      golsContra: 1,
      observacao: "Grupo B",
      marcadores: [
        { jogador: "renan-bicudo", gols: 2 },
        { jogador: "lucas-guirado", gols: 1 },
      ],
    },
      {
      fase: "Fase de grupos",
      adversario: "Vasco da Brahma",
      golsPro: 8,
      golsContra: 0,
      observacao: "Grupo B",
      marcadores: [
        { jogador: "lucas-guirado", gols: 4 },
        { jogador: "renan-bicudo", gols: 1 },
        { jogador: "guizao", gols: 1 },
        { jogador: "sacoman", gols: 1 },
        { jogador: "rafael", gols: 1 },
      ],
    },
      { fase: "Semifinal", adversario: "Pipizudos", golsPro: 3, golsContra: 0, observacao: "Clássico" },
      { fase: "Final", adversario: "Coringas do Brioli", golsPro: 2, golsContra: 0 },
    ],
    golsMarcados: 17,
    golsSofridos: 2,
    premios: [
      { premio: "Artilheiro", jogador: "lucas-guirado" },
      { premio: "Maior garçom", jogador: "guiradinho" },
      { premio: "Melhor goleiro", jogador: "falaschi" },
    ],
    elenco: [
      { jogador: "falaschi", numero: 12, posicoes: ["Goleiro"] },
      { jogador: "diogo-s", numero: 99, posicoes: ["Zaga"] },
      { jogador: "douglas", numero: 4, posicoes: ["Zaga"] },
      { jogador: "sacoman", numero: 67, posicoes: ["Zaga"], gols: 1 },
      { jogador: "guiradinho", numero: 14, posicoes: ["Ala Esquerda"] },
      { jogador: "joao-g", numero: 17, posicoes: ["Ala Esquerda"] },
      { jogador: "gringo", numero: 3, posicoes: ["Ala Direita"] },
      { jogador: "rafael", numero: 6, posicoes: ["Meia Defensivo"], gols: 3 },
      { jogador: "renan-bicudo", numero: 30, posicoes: ["Meia Central"], gols: 3 },
      { jogador: "ricardo", numero: 8, posicoes: ["Meia Central"], apelido: "R.Guirado" },
      { jogador: "morrone", numero: 9, posicoes: ["Meia Ofensivo"], gols: 1 },
      { jogador: "guizao", numero: 22, posicoes: ["Meia Ofensivo"], gols: 1 },
      { jogador: "lucas-guirado", numero: 10, posicoes: ["Ataque"], apelido: "Guirado", gols: 8 },
      { jogador: "galego", numero: 11, posicoes: ["Ataque"] },
    ],
    galeria: [
      { foto: "/img/meller-cup-2026/falaschi-melhor-goleiro.webp", legenda: "Falaschi com o troféu de melhor goleiro.", largura: 720, altura: 1280 },
      { foto: "/img/meller-cup-2026/guiradinho-maior-garcom.webp", legenda: "Guiradinho com o troféu de maior garçom e a taça de campeão.", largura: 900, altura: 1600 },
      { foto: "/img/meller-cup-2026/guirado-artilheiro.webp", legenda: "Guirado, o camisa 10, com a chuteira de artilheiro e a taça de campeão.", largura: 964, altura: 1600 },
      { foto: "/img/meller-cup-2026/time-unido.webp", legenda: "O time unido.", largura: 776, altura: 1280 },
      { foto: "/img/meller-cup-2026/time-posado-1.webp", legenda: "O time em posição para a foto.", largura: 720, altura: 1280 },
      { foto: "/img/meller-cup-2026/time-posado-2.webp", legenda: "O time em posição para a foto.", largura: 720, altura: 1280 },
      { foto: "/img/meller-cup-2026/time-campeao.webp", legenda: "Los Halcones, bicampeão da Meller Cup.", largura: 1200, altura: 961 },
    ],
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
        alt: "Tabela de jogos da 3ª Meller Cup, parte 2: rodadas 4 a 6, semifinais e grande final.",
        largura: 1440,
        altura: 1800,
      },
    ],
  },
];


export const edicoesRecentes = [...edicoes].sort((a, b) => b.ordem - a.ordem);
export const edicoesAntigas = [...edicoes].sort((a, b) => a.ordem - b.ordem);

export function acharEdicao(slug: string) {
  return edicoes.find((e) => e.slug === slug);
}

export function golsComAutor(e: Edicao) {
  return e.elenco.reduce((t, c) => t + (c.gols ?? 0), 0);
}

export function golsDaEdicao(e: Edicao) {
  return e.golsMarcados ?? golsComAutor(e);
}
