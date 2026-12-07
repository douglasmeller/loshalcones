import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import FotoJogador from "@/components/FotoJogador";
import { Aviso, Numero, Secao, Selo } from "@/components/ui";
import { clube } from "@/data/clube";
import { edicoesAntigas } from "@/data/edicoes";
import { camisasPesadas } from "@/data/hall";
import { acharJogador, jogadores } from "@/data/jogadores";
import { proxima } from "@/data/proxima";
import { fichaDe } from "@/lib/calculos";
import { formatarData } from "@/lib/datas";

export function generateStaticParams() {
  return jogadores.map((j) => ({ slug: j.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/elenco/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  return { title: acharJogador(slug)?.apelido ?? "Jogador" };
}

export default async function Jogador({ params }: PageProps<"/elenco/[slug]">) {
  const { slug } = await params;
  const j = acharJogador(slug);
  if (!j) notFound();

  const f = fichaDe(j);
  const lenda = camisasPesadas.find((l) => l.jogador === j.slug);
  const premios = edicoesAntigas.flatMap((e) =>
    (e.premios ?? []).filter((pr) => pr.jogador === j.slug).map((pr) => ({ ...pr, edicao: e })),
  );
  const numeros = [
    ...new Set(
      f.participacoes.map((p) => p.numero).filter((n) => n !== undefined),
    ),
  ];
  const outrosApelidos = [
    ...new Set(f.participacoes.map((p) => p.apelido)),
  ].filter((a) => a !== j.apelido);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <Link href="/elenco" className="text-sm text-muted hover:text-gold">
        ← Elenco
      </Link>

      <div className="mt-6 grid items-center gap-8 sm:grid-cols-[auto_1fr]">
        <div className="escudo-entrar relative mx-auto aspect-[4/5] w-64 overflow-hidden rounded-xl borda-ouro sm:w-72">
          <FotoJogador
            foto={f.foto}
            numero={f.numeroAtual}
            alt={`${f.apelido}, ${f.nome}`}
            sizes="(min-width: 640px) 288px, 256px"
            priority
            numeroGrande="text-[9rem]"
          />
        </div>
        <div className="hero-item">
          <div className="flex flex-wrap gap-2">
            {f.fundador && <Selo resultado="campeao">Fundador</Selo>}
            {f.capitao && <Selo resultado="campeao">Capitão</Selo>}
            {f.viceCapitao && <Selo resultado="campeao">Vice-capitão</Selo>}
            {f.goleiro && <Selo resultado="outro">Goleiro</Selo>}
            {f.tecnico && <Selo resultado="outro">Jogador-técnico</Selo>}
            {f.estreante && <Selo resultado="outro">Estreante</Selo>}
            {lenda && <Selo resultado="campeao">Camisa pesada</Selo>}
          </div>
          <h1 className="mt-3 font-display text-4xl font-extrabold uppercase texto-ouro sm:text-5xl">
            {f.apelido}
          </h1>
          {f.nome !== f.apelido && <p className="mt-1 text-lg">{f.nome}</p>}
          {outrosApelidos.length > 0 && (
            <p className="text-sm text-muted">
              Também já jogou como {outrosApelidos.join(", ")}
            </p>
          )}
          {f.fundador && (
            <p className="mt-3 text-sm text-gold-light">
              Fundou o {clube.nomeCompleto} em{" "}
              {formatarData(clube.fundacaoData)}.
            </p>
          )}
          {f.convocado && (
            <p className="mt-3 text-sm">
              Na{" "}
              <Link href="/proxima-meller-cup" className="text-gold hover:underline">
                {proxima.nome}
              </Link>
              {proxima.dataConfirmada && <> ({formatarData(proxima.dataConfirmada)})</>}: camisa{" "}
              <span className="text-gold">#{f.convocado.numero}</span>, {f.convocado.posicoes.join(" e ").toLowerCase()}.
            </p>
          )}
          {numeros.length > 0 && (
            <p className="mt-3 text-sm text-muted">
              {numeros.length === 1 ? "Camisa" : "Camisas"}{" "}
              <span className="text-gold">
                {numeros.map((n) => `#${n}`).join(", ")}
              </span>
            </p>
          )}
        </div>
      </div>

      <div className="mt-10 grid grid-cols-3 gap-3">
        <Numero
          valor={f.participacoes.length}
          rotulo={f.participacoes.length === 1 ? "Competição" : "Competições"}
        />
        <Numero valor={f.gols} rotulo="Gols" destaque={f.gols > 0} />
        <Numero valor={f.jogos ?? "–"} rotulo="Partidas" />
      </div>

      {premios.length > 0 && (
        <Secao titulo="Prêmios">
          <ul className="grid gap-3 sm:grid-cols-2">
            {premios.map((pr) => (
              <li
                key={pr.edicao.slug + pr.premio}
                data-revelar
                className="reluz flex items-center gap-3 rounded-xl borda-ouro bg-gradient-to-br from-card-2 to-card px-4 py-3"
              >
                <span className="text-2xl">🏅</span>
                <span>
                  <span className="block font-display font-extrabold uppercase">{pr.premio}</span>
                  <Link href={`/competicoes/${pr.edicao.slug}`} className="text-sm text-muted hover:text-gold">
                    {pr.edicao.nome}
                  </Link>
                </span>
              </li>
            ))}
          </ul>
        </Secao>
      )}

      {lenda && (
        <Secao titulo={lenda.titulo}>
          <ul className="space-y-2">
            {lenda.feitos.map((feito) => (
              <li
                key={feito}
                data-revelar
                className="flex gap-3 rounded-lg border border-line bg-card px-4 py-3"
              >
                <span className="text-gold">★</span>
                {feito}
              </li>
            ))}
          </ul>
        </Secao>
      )}

      <Secao titulo="Pelo Halcones">
        {f.estreante ? (
          <Aviso>
            Ainda não disputou nenhuma competição. A estreia é na próxima Meller
            Cup.
          </Aviso>
        ) : (
          <div
            data-revelar
            className="overflow-x-auto rounded-lg border border-line"
          >
            <table className="w-full text-left text-sm">
              <thead className="bg-card text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-4 py-3">Competição</th>
                  <th className="px-4 py-3">Camisa</th>
                  <th className="px-4 py-3">Gols</th>
                  <th className="px-4 py-3">Resultado</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {f.participacoes.map((p) => (
                  <tr key={p.edicao.slug}>
                    <td className="px-4 py-3">
                      <Link
                        href={`/competicoes/${p.edicao.slug}`}
                        className="hover:text-gold"
                      >
                        {p.edicao.nome}
                      </Link>
                      <span className="block text-xs text-muted">
                        {p.edicao.mes}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gold">
                      {p.numero !== undefined ? `#${p.numero}` : "–"}
                    </td>
                    <td className="px-4 py-3">{p.gols}</td>
                    <td className="px-4 py-3">
                      <Selo resultado={p.edicao.resultado}>
                        {p.edicao.resultadoTexto}
                      </Selo>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Secao>
    </div>
  );
}
