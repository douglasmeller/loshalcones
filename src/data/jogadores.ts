// Todo mundo que já vestiu a camisa do Halcones, uma vez só por pessoa.
// Número e gols de cada torneio ficam em edicoes.ts, no elenco de cada edição.
// "jogos" só está preenchido quando sabemos o número certo.
// Para colocar foto: salve o recorte sem fundo em /public/img/elenco e preencha foto: "/img/plantel/arquivo.webp".

export type Jogador = {
  slug: string;
  apelido: string;
  nome: string;
  goleiro?: boolean;
  capitao?: boolean;
  viceCapitao?: boolean;
  tecnico?: boolean;
  fundador?: boolean;
  jogos?: number;
  foto?: string;
};

export const jogadores: Jogador[] = [
  { slug: "lucas-guirado", apelido: "Lucas Guirado", nome: "Lucas Augusto Rodrigues Guirado", capitao: true, jogos: 16, foto: "/img/plantel/lucas-guirado.webp" },
  { slug: "silvarenga", apelido: "Silvarenga", nome: "Gabriel Silvarenga", jogos: 5 },
  { slug: "falaschi", apelido: "Falaschi", nome: "Felipe Falaschi Cadedo", goleiro: true, jogos: 16, foto: "/img/plantel/falaschi.webp" },
  { slug: "doug", apelido: "Doug", nome: "Douglas Fabiano Guirado" },
  { slug: "douglas", apelido: "Douglas", nome: "Douglas Meller Guirado", fundador: true, viceCapitao: true, foto: "/img/plantel/douglas.webp" },
  { slug: "guiradinho", apelido: "Guiradinho", nome: "Joshua Filipe Rodrigues Guirado", foto: "/img/plantel/guiradinho.webp" },
  { slug: "gringo", apelido: "Gringo", nome: "Diego Povidaiko", foto: "/img/plantel/gringo.webp" },
  { slug: "ricardo", apelido: "Ricardo", nome: "Ricardo Augusto Guirado", tecnico: true, foto: "/img/plantel/ricardo.webp" },
  { slug: "enzo", apelido: "Enzo", nome: "Enzo Yugo Miyamoto Rosada" },
  { slug: "luizin", apelido: "Luizin", nome: "Luiz Felipe Angeli" },
  { slug: "miranda", apelido: "Mirandinha", nome: "Arthur Miranda", jogos: 3 },
  { slug: "euclides", apelido: "Euclides", nome: "Euclides Cortês Guirado" },
  { slug: "joao-paulo", apelido: "João Paulo", nome: "João Paulo Campiolo Almeida" },
  { slug: "joao", apelido: "João", nome: "João" },
  { slug: "will", apelido: "Will", nome: "William Andrade" },
  { slug: "joao-lucas", apelido: "João Lucas", nome: "João Lucas Marinelli" },
  { slug: "samu", apelido: "Samu", nome: "Samuel" },
  { slug: "sacoman", apelido: "Sacoman", nome: "Guilherme Sacoman Navarrete", foto: "/img/plantel/sacoman.webp" },
  { slug: "saulo", apelido: "Saulo", nome: "Saulo Melo Neto" },
  { slug: "bronzetti", apelido: "Bronzetti", nome: "Eduardo Bronzetti" },
  // Estreantes de 2026. Quando souber o nome completo, troque o "nome".
  { slug: "joao-g", apelido: "João G", nome: "João G", foto: "/img/plantel/joao-g.webp" },
  { slug: "guizao", apelido: "Guizão", nome: "Guizão", foto: "/img/plantel/guizao.webp" },
  { slug: "morrone", apelido: "Morrone", nome: "Morrone", foto: "/img/plantel/morrone.webp" },
  { slug: "diogo-s", apelido: "Diogo S.", nome: "Diogo S.", foto: "/img/plantel/diogo-s.webp" },
  { slug: "galego", apelido: "Galego", nome: "Felipe" },
  { slug: "gustavo", apelido: "Gustavo", nome: "Gustavo" },
  { slug: "rafael", apelido: "Rafael Pitbull", nome: "Rafael" },
  { slug: "renan-bicudo", apelido: "Renan Bicudo", nome: "Renan Bicudo", foto: "/img/plantel/renan-bicudo.webp" },
];

export function acharJogador(slug: string) {
  return jogadores.find((j) => j.slug === slug);
}
