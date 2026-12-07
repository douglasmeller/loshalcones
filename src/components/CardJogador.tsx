import Link from "next/link";
import FotoJogador from "./FotoJogador";
import Inclinar from "./Inclinar";
import type { FichaJogador } from "@/lib/calculos";

// Dados do jogador numa edição específica. Sem isso, o card mostra o resumo da carreira.
export type NaEdicao = {
  numero?: number;
  apelido?: string;
  posicoes?: string[];
  gols?: number;
  estreia?: boolean;
};

// Card estilo figurinha, com inclinação 3D no hover.
export default function CardJogador({ f, edicao }: { f: FichaJogador; edicao?: NaEdicao }) {
  const numero = edicao ? edicao.numero : f.numeroAtual;
  const apelido = edicao?.apelido ?? f.apelido;
  // Edição já jogada: rodapé com os gols dela. Próxima edição (sem gols ainda): rodapé com a carreira.
  const golsDaEdicao = edicao?.gols !== undefined;
  const gols = golsDaEdicao ? edicao.gols! : f.gols;
  const estreante = edicao?.estreia ?? f.estreante;

  return (
    <div data-revelar className="h-full">
      <Inclinar className="h-full">
        <Link
          href={`/elenco/${f.slug}`}
          className="group relative flex h-full flex-col overflow-hidden rounded-xl borda-ouro bg-gradient-to-b from-card-2 to-card transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(224,176,60,0.45)]"
        >
          {/* Foto recortada sobre o fundo do card; o número é sempre o da edição mostrada. */}
          <div className="relative aspect-[4/5]">
            <FotoJogador foto={f.foto} numero={numero} alt={`${f.apelido}, ${f.nome}`} sizes="(min-width: 1024px) 270px, (min-width: 640px) 33vw, 50vw" />
          </div>
          <div className="flex flex-1 flex-col border-t border-line p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="min-w-0 break-words font-display text-base font-semibold uppercase transition-colors group-hover:text-gold sm:text-lg">
                {apelido}
              </h3>
              {/* No celular o número já aparece grande atrás da foto. */}
              {numero !== undefined && <span className="hidden shrink-0 font-display text-gold sm:inline">#{numero}</span>}
            </div>
            {edicao?.posicoes && edicao.posicoes.length > 0 ? (
              <p className="text-xs font-semibold uppercase tracking-wide text-halcon">{edicao.posicoes.join(" · ")}</p>
            ) : (
              f.nome !== f.apelido && <p className="text-xs text-muted">{f.nome}</p>
            )}
            {(f.capitao || f.viceCapitao || f.goleiro || f.tecnico || estreante) && (
              <div className="mt-2 flex flex-wrap gap-1">
                {f.capitao && <Tag titulo="Capitão">C</Tag>}
                {f.viceCapitao && <Tag titulo="Vice-capitão">VC</Tag>}
                {f.goleiro && <Tag titulo="Goleiro">🧤</Tag>}
                {f.tecnico && <Tag titulo="Jogador-técnico">Técnico</Tag>}
                {estreante && <Tag titulo="Primeira competição pelo Halcones">Estreante</Tag>}
              </div>
            )}
            <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted">
              <span>
                {golsDaEdicao
                  ? "Na competição"
                  : f.estreante
                    ? "Estreia em 2026"
                    : `${f.participacoes.length} ${f.participacoes.length === 1 ? "competição" : "competições"}`}
              </span>
              <span className={gols > 0 ? "font-semibold text-foreground" : ""}>
                {gols} {gols === 1 ? "gol" : "gols"}
              </span>
            </div>
          </div>
        </Link>
      </Inclinar>
    </div>
  );
}

function Tag({ children, titulo }: { children: React.ReactNode; titulo: string }) {
  return (
    <span title={titulo} aria-label={titulo} className="rounded bg-gold px-1.5 py-0.5 text-[10px] font-bold text-black">
      {children}
    </span>
  );
}
