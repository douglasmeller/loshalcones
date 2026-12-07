import type { Metadata } from "next";
import Image from "next/image";
import CardJogador from "@/components/CardJogador";
import DiasAte from "@/components/DiasAte";
import Lightbox from "@/components/Lightbox";
import { Aviso, Secao, Titulo } from "@/components/ui";
import { clube } from "@/data/clube";
import { edicoesRecentes } from "@/data/edicoes";
import { acharJogador } from "@/data/jogadores";
import { proxima } from "@/data/proxima";
import { fichaDe } from "@/lib/calculos";
import { diaDaSemana, formatarData } from "@/lib/datas";

export const metadata: Metadata = { title: "Próximo desafio" };

export default function ProximaMellerCup() {
  const confirmada = proxima.dataConfirmada;
  const datas = confirmada ? [confirmada] : proxima.datasPossiveis;
  const ultima = edicoesRecentes[0];
  // Na ordem das posições, como na escalação oficial.
  const convocados = proxima.elenco.map((c) => ({
    c,
    f: fichaDe(acharJogador(c.jogador)!),
  }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Titulo
        sobre={proxima.nome}
        sub={
          ultima.resultado === "campeao"
            ? `O ${clube.nome} chega como atual campeão, depois do título na ${ultima.nome}. Confira como foi na página da competição.`
            : undefined
        }
      >
        A volar de novo
      </Titulo>

      {datas.length === 0 && (
        <div
          data-revelar
          className="rounded-xl borda-ouro bg-gradient-to-br from-card-2 to-card p-6 text-center"
        >
          <p className="text-xs uppercase tracking-[0.25em] text-muted">
            {proxima.nome}
          </p>
          <p className="mt-2 font-display text-3xl font-extrabold">
            Aguardando o próximo desafio
          </p>
          <p className="mt-3 text-sm text-muted">
            Ainda não há uma nova competição marcada. Quando houver, tudo aparece
            aqui.
          </p>
        </div>
      )}
      <div className={`grid gap-4 ${datas.length > 1 ? "sm:grid-cols-2" : ""}`}>
        {datas.map((d) => (
          <div
            key={d}
            data-revelar
            className="reluz rounded-xl borda-ouro bg-gradient-to-br from-card-2 to-card p-6 text-center"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-muted">
              {diaDaSemana(d)}
            </p>
            <p className="mt-2 font-display text-3xl font-extrabold">
              {formatarData(d)}
            </p>
            <p className="mt-3 font-display text-xl text-gold">
              <DiasAte data={d} />
            </p>
          </div>
        ))}
      </div>
      {datas.length > 1 && !confirmada && (
        <p className="mt-3 text-center text-sm text-muted">
          Data ainda não confirmada. Uma das duas vai ser a escolhida.
        </p>
      )}

      {proxima.jogos.length > 0 && (
        <Secao titulo="Jogos do Halcones">
          <p
            data-revelar
            className="-mt-2 mb-4 text-sm uppercase tracking-wider text-muted"
          >
            {proxima.fase}
          </p>
          <ol className="grid gap-3 sm:grid-cols-3">
            {proxima.jogos.map((j) => (
              <li
                key={j.rodada}
                data-revelar
                className="reluz flex items-center gap-4 rounded-xl borda-ouro bg-gradient-to-br from-card-2 to-card p-5"
              >
                <span className="text-center">
                  <span className="block text-[11px] uppercase tracking-wider text-muted">
                    {j.rodada}
                  </span>
                  <span className="block font-display text-3xl font-extrabold text-gold">
                    {j.hora}
                  </span>
                </span>
                <span className="min-w-0 border-l border-line pl-4">
                  <span className="block text-xs uppercase tracking-wider text-muted">
                    {clube.nome} x
                  </span>
                  <span className="block font-display text-lg font-semibold uppercase">
                    {j.adversario}
                  </span>
                </span>
              </li>
            ))}
          </ol>
          <p
            data-revelar
            className="mt-4 text-center font-display text-lg text-gold-light"
          >
            Venha nos assistir! Venha de{" "}
            <span className="text-gold">amarelo</span> e{" "}
            <span className="text-halcon">vermelho</span>!
          </p>
        </Secao>
      )}

      {proxima.artes.length > 0 && (
        <Secao titulo="Confrontos e tabela">
          <Lightbox imagens={proxima.artes} />
        </Secao>
      )}

      {proxima.local && (
        <Secao titulo="Local">
          {proxima.local ? (
            <div
              data-revelar
              className="flex flex-col gap-3 rounded-xl border border-line bg-card p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="text-lg">📍 {proxima.local}</p>
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(proxima.local)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="botao shrink-0 rounded border border-line px-4 py-2 text-center text-sm hover:border-gold hover:text-gold"
              >
                Ver no mapa ↗
              </a>
            </div>
          ) : (
            <Aviso>Local a definir.</Aviso>
          )}
        </Secao>
      )}

      {convocados.length > 0 && (
        <Secao titulo={`Elenco · ${convocados.length} convocados`}>
          {convocados.length === 0 ? (
            <Aviso>O elenco ainda não foi definido.</Aviso>
          ) : (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {convocados.map(({ c, f }) => (
                <CardJogador
                  key={f.slug}
                  f={f}
                  edicao={{
                    numero: c.numero,
                    apelido: c.apelido,
                    posicoes: c.posicoes,
                  }}
                />
              ))}
            </div>
          )}
        </Secao>
      )}

      <div className="mt-16 flex justify-center">
        <Image
          src={clube.escudo}
          alt=""
          width={96}
          height={96}
          className="escudo-flutuante opacity-60"
        />
      </div>
    </div>
  );
}
