// Uma notícia por item. A mais nova aparece primeiro.
// "data" pode ser AAAA-MM-DD ou só AAAA-MM quando não sabemos o dia.
// "corpo" é uma lista de parágrafos.

export type Noticia = {
  slug: string;
  titulo: string;
  data: string;
  resumo: string;
  foto?: string;
  // Preencha quando a capa não for paisagem (ex: post em pé): a notícia mostra a imagem inteira.
  fotoTamanho?: { largura: number; altura: number };
  fotoAlt?: string;
  corpo: string[];
};

export const noticias: Noticia[] = [
  {
    slug: "los-halcones-e-bicampeao-da-meller-cup",
    titulo: "Los Halcones é bicampeão da Meller Cup",
    data: "2026-12-05",
    resumo: "Invicto, o Halcones venceu o Coringas do Brioli por 2 a 0 na final e levantou a taça da 3ª Meller Cup.",
    foto: "/img/meller-cup-2026/time-campeao.webp",
    fotoAlt: "O Los Halcones bicampeão da Meller Cup, com a taça e as medalhas no campo da Arena Ferrari.",
    corpo: [
      "Deu Halcones de novo! No sábado, 5 de dezembro, na Arena Ferrari, o Los Halcones conquistou a 3ª Meller Cup e chegou ao bicampeonato.",
      "Na fase de grupos, empate por 1 a 1 com o Coringas do Brioli, vitória por 3 a 1 sobre o Namoral e goleada de 8 a 0 no Vasco da Brahma. Na semifinal, 3 a 0 nos Pipizudos. Na grande final, o reencontro com o Coringas do Brioli terminou 2 a 0 para o Halcones.",
      "Foram 4 vitórias e 1 empate, com 17 gols marcados e só 2 sofridos. Com a campanha, o clube chegou a 10 jogos de invencibilidade.",
      "Guirado, o camisa 10, foi o artilheiro da competição, com 8 gols. Renan Bicudo e Rafael Pitbull marcaram 3 cada, e Guizão, Sacoman e Morrone fizeram 1 gol cada.",
      "Nos prêmios individuais, deu Halcones: Guirado foi o artilheiro, Guiradinho foi o maior garçom e Falaschi, que jogou todos os minutos do torneio, foi eleito o melhor goleiro pela segunda edição seguida.",
      "A volar Halcones!",
    ],
  },
  {
    slug: "3-meller-cup-confirmada-sabado-05-12-arena-ferrari",
    titulo: "3ª Meller Cup confirmada: sábado, 05/12, na Arena Ferrari",
    data: "2026-12-02",
    resumo: "Saíram os jogos do Halcones na fase de grupos: três partidas no Grupo B, a primeira às 8h.",
    foto: "/img/meller-cup-2026/confrontos.webp",
    fotoTamanho: { largura: 1440, altura: 1800 },
    fotoAlt:
      "Arte dos confrontos do Los Halcones na fase de grupos da Meller Cup 2026: 08:00 contra Coringas do Brioli, 08:40 contra Namoral e 11:20 contra Vasco da Brahma.",
    corpo: [
      "Está confirmado: a 3ª Meller Cup acontece no sábado, 5 de dezembro de 2026, na Arena Ferrari, em Maringá.",
      "O Los Halcones está no Grupo B e joga no Campo B. Na fase de grupos, são três partidas: às 08:00 contra o Coringas do Brioli, às 08:40 contra o Namoral e às 11:20 contra o Vasco da Brahma.",
      "O Halcones chega como atual campeão, depois do título da 2ª Meller Cup, em julho de 2025.",
      "Venha nos assistir! Venha de amarelo e vermelho! A volar Halcones!",
    ],
  },
  {
    slug: "proxima-meller-cup-tem-duas-datas-possiveis",
    titulo: "Próxima Meller Cup tem duas datas possíveis",
    data: "2026-10-06",
    resumo: "O torneio deve acontecer em 28 de novembro ou 5 de dezembro de 2026.",
    corpo: [
      "A próxima Meller Cup já tem duas datas na mesa: 28 de novembro ou 5 de dezembro de 2026. A confirmação ainda não saiu.",
      "O Halcones chega como atual campeão, depois do título conquistado em julho de 2025.",
    ],
  },
  // As duas notícias de prêmios têm a mesma data do título; ficam acima dele por estarem antes na lista.
  {
    slug: "falaschi-melhor-goleiro-da-meller-cup",
    titulo: "Falaschi é eleito o melhor goleiro da Meller Cup",
    data: "2025-07",
    resumo: "O camisa 12 fechou o gol na campanha do título e levou o prêmio de melhor goleiro.",
    corpo: [
      "Felipe Falaschi, o camisa 12 do Halcones, foi eleito o melhor goleiro da 2ª Meller Cup.",
      "Na semifinal, o clássico contra os Pipizudos terminou 4 a 0, sem gols sofridos. Na final, segurou a vitória por 3 a 2 sobre o Namoral.",
      "Falaschi é o jogador com mais minutos em campo pelo clube: esteve em campo em 100% do tempo de todas as partidas que o Halcones já disputou.",
    ],
  },
  {
    slug: "silvarenga-artilheiro-mvp-e-gol-mais-bonito",
    titulo: "Silvarenga leva artilharia, MVP e gol mais bonito",
    data: "2025-07",
    resumo: "O camisa 17 saiu da 2ª Meller Cup com três prêmios.",
    corpo: [
      "Gabriel Silvarenga, o camisa 17 do Halcones, foi o grande nome da 2ª Meller Cup: artilheiro, MVP e autor do gol mais bonito do torneio.",
      "Foram 6 gols em 5 partidas, 2 deles na grande final contra o Namoral, vencida por 3 a 2.",
    ],
  },
  {
    slug: "los-halcones-campeao-da-meller-cup",
    titulo: "Los Halcones é campeão da Meller Cup",
    data: "2025-07",
    resumo: "4 a 0 nos Pipizudos na semifinal, 3 a 2 no Namoral na final. O título é do Halcones.",
    foto: "/fotos/meller-cup-jul-2025.jpg",
    corpo: [
      "Seis meses depois do vice na estreia, o Halcones voltou à Meller Cup de camisa preta e saiu com o título.",
      "Na semifinal, o clássico contra os Pipizudos terminou 4 a 0. Na grande final, vitória por 3 a 2 sobre o Namoral, com 2 gols de Silvarenga.",
      "Silvarenga terminou o torneio como artilheiro e MVP, com 6 gols. O capitão Lucas Guirado marcou mais 5.",
    ],
  },
  {
    slug: "estreia-com-vice-na-meller-cup",
    titulo: "Na estreia, Los Halcones é vice da Meller Cup",
    data: "2025-02",
    resumo: "O clube nasceu, foi à final no primeiro torneio e voltou para casa com a medalha de prata.",
    foto: "/fotos/meller-cup-fev-2025.webp",
    corpo: [
      "O Club de Futbol Los Halcones fez sua estreia na Meller Cup de fevereiro de 2025, de camisa vermelha.",
      "Em um único dia de jogos, o time chegou à final e terminou como vice-campeão. O capitão Lucas Guirado fez 5 dos 7 gols do clube no torneio.",
    ],
  },
];

export const noticiasRecentes = [...noticias].sort((a, b) => b.data.localeCompare(a.data));

export function acharNoticia(slug: string) {
  return noticias.find((n) => n.slug === slug);
}
