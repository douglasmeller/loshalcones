import Image from "next/image";
import Link from "next/link";
import { escudoDe } from "@/data/adversarios";
import type { Jogo } from "@/data/edicoes";
import { acharJogador } from "@/data/jogadores";
import { clube } from "@/data/clube";

export default function Placar({ jogo }: { jogo: Jogo }) {
  const venceu = jogo.golsPro > jogo.golsContra;
  const empatou = jogo.golsPro === jogo.golsContra;
  return (
    <div className="rounded-lg border border-line bg-card p-4">
      <div className="flex items-center justify-between text-xs uppercase tracking-wider text-muted">
        <span>
          {jogo.fase}
          {jogo.observacao && <span className="text-halcon"> · {jogo.observacao}</span>}
        </span>
        <span className={venceu ? "text-gold" : empatou ? "" : "text-halcon"}>
          {venceu ? "Vitória" : empatou ? "Empate" : "Derrota"}
        </span>
      </div>
      <div className="mt-3 grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <Time nome={clube.nome} escudo={clube.escudo} />
        <span className="font-display text-3xl font-extrabold tabular-nums">
          {jogo.golsPro} <span className="text-muted">×</span> {jogo.golsContra}
        </span>
        <Time nome={jogo.adversario} escudo={escudoDe(jogo.adversario)} direita />
      </div>
      {jogo.marcadores && jogo.marcadores.length > 0 && (
        <p className="mt-3 text-xs text-muted">
          ⚽{" "}
          {jogo.marcadores.map((m, i) => {
            const j = acharJogador(m.jogador);
            return (
              <span key={m.jogador}>
                {i > 0 && ", "}
                <Link href={`/elenco/${m.jogador}`} className="hover:text-gold">
                  {j?.apelido ?? m.jogador}
                </Link>
                {m.gols > 1 && ` (${m.gols})`}
              </span>
            );
          })}
        </p>
      )}
    </div>
  );
}

function Time({ nome, escudo, direita }: { nome: string; escudo?: string; direita?: boolean }) {
  return (
    <span className={`flex min-w-0 flex-col items-center gap-1.5 text-center sm:gap-2 ${direita ? "sm:flex-row-reverse sm:text-right" : "sm:flex-row sm:text-left"}`}>
      {escudo ? (
        <Image src={escudo} alt={`Escudo do ${nome}`} width={48} height={48} className="h-10 w-10 shrink-0 object-contain sm:h-12 sm:w-12" />
      ) : (
        <span aria-hidden className="h-10 w-10 shrink-0 sm:h-12 sm:w-12" />
      )}
      <span className="font-display text-sm font-semibold uppercase leading-tight sm:text-base">{nome}</span>
    </span>
  );
}
