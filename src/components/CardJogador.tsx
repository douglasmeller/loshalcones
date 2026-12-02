import Image from "next/image";
import Link from "next/link";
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
  // Os cartazes são de 2026: em edições passadas, o card mostra o número da época.
  const foto = golsDaEdicao ? undefined : f.foto;

  return (
    <div data-revelar className="h-full">
      <Inclinar className="h-full">
        <Link
          href={`/elenco/${f.slug}`}
          className="group relative flex h-full flex-col overflow-hidden rounded-xl borda-ouro bg-gradient-to-b from-card-2 to-card transition-shadow duration-500 hover:shadow-[0_20px_50px_-20px_rgba(224,176,60,0.45)]"
        >
          {/* Retrato 4:5, o mesmo formato dos cartazes de apresentação. */}
          <div className="relative flex aspect-[4/5] items-center justify-center overflow-hidden">
            {foto ? (
              <Image
                src={foto}
                alt={f.apelido}
                fill
                sizes="300px"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
            ) : (
              <span className="font-display text-7xl font-extrabold texto-ouro opacity-90 transition-transform duration-500 group-hover:scale-110">
                {numero ?? "–"}
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col border-t border-line p-4">
            <div className="flex items-baseline justify-between gap-2">
              <h3 className="min-w-0 break-words font-display text-base font-semibold uppercase transition-colors group-hover:text-gold sm:text-lg">
                {apelido}
              </h3>
              {/* Sem foto, o número já aparece grande no card. */}
              {foto && numero !== undefined && <span className="shrink-0 font-display text-gold">#{numero}</span>}
            </div>
            {edicao?.posicoes && edicao.posicoes.length > 0 ? (
              <p className="text-xs font-semibold uppercase tracking-wide text-halcon">{edicao.posicoes.join(" · ")}</p>
            ) : (
              f.nome !== f.apelido && <p className="text-xs text-muted">{f.nome}</p>
            )}
            {/* Etiquetas ficam aqui, e não sobre a foto, para não cobrir o número do cartaz. */}
            {(f.capitao || f.goleiro || f.tecnico || estreante) && (
              <div className="mt-2 flex flex-wrap gap-1">
                {f.capitao && <Tag titulo="Capitão">C</Tag>}
                {f.goleiro && <Tag titulo="Goleiro">🧤</Tag>}
                {f.tecnico && <Tag titulo="Jogador-técnico">Técnico</Tag>}
                {estreante && <Tag titulo="Primeira edição pelo Halcones">Estreante</Tag>}
              </div>
            )}
            <div className="mt-auto flex items-center justify-between pt-3 text-xs text-muted">
              <span>
                {golsDaEdicao
                  ? "Na edição"
                  : f.estreante
                    ? "Estreia em 2026"
                    : `${f.participacoes.length} ${f.participacoes.length === 1 ? "edição" : "edições"}`}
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
