import { edicoesAntigas, type Edicao } from "@/data/edicoes";
import { jogadores, type Jogador } from "@/data/jogadores";
import { proxima, type Convocacao } from "@/data/proxima";

export type Participacao = {
  edicao: Edicao;
  numero?: number;
  gols: number;
  apelido: string;
};

export type FichaJogador = Jogador & {
  participacoes: Participacao[];
  gols: number;
  numeroAtual?: number;
  // Convocação para a próxima Meller Cup, se houver.
  convocado?: Convocacao;
  estreante: boolean;
};

export function fichaDe(j: Jogador): FichaJogador {
  const participacoes: Participacao[] = [];
  for (const e of edicoesAntigas) {
    const c = e.elenco.find((x) => x.jogador === j.slug);
    if (c) participacoes.push({ edicao: e, numero: c.numero, gols: c.gols ?? 0, apelido: c.apelido ?? j.apelido });
  }
  const convocado = proxima.elenco.find((c) => c.jogador === j.slug);
  return {
    ...j,
    participacoes,
    gols: participacoes.reduce((t, p) => t + p.gols, 0),
    // O número da próxima edição vale como o atual (é o que está nos cartazes).
    numeroAtual: convocado?.numero ?? participacoes.at(-1)?.numero,
    convocado,
    // Estreante = ainda não jogou nenhuma edição, mas está convocado para a próxima.
    estreante: participacoes.length === 0 && convocado !== undefined,
  };
}

// Mais gols primeiro, depois quem jogou mais edições, depois ordem alfabética.
// Quem nunca jogou e não está convocado (ex: saiu antes de estrear) fica nos dados, mas fora das listas.
export function todasAsFichas() {
  return jogadores
    .map(fichaDe)
    .filter((f) => f.participacoes.length > 0 || f.convocado !== undefined)
    .sort(
      (a, b) =>
        b.gols - a.gols ||
        b.participacoes.length - a.participacoes.length ||
        a.apelido.localeCompare(b.apelido, "pt-BR"),
    );
}

export function artilharia() {
  return todasAsFichas().filter((f) => f.gols > 0);
}

// Posição com empate: quem tem os mesmos gols divide a colocação (1, 2, 3, 4, 4, 4...).
export function comPosicao<T extends { gols: number }>(lista: T[]) {
  return lista.map((item, i) => ({
    ...item,
    posicao: lista.findIndex((x) => x.gols === item.gols) + 1,
    empatado: lista.filter((x) => x.gols === item.gols).length > 1,
    indice: i,
  }));
}
