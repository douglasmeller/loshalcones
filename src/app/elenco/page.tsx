import type { Metadata } from "next";
import Abas, { type Aba } from "@/components/Abas";
import CardJogador from "@/components/CardJogador";
import { Titulo } from "@/components/ui";
import { acharJogador } from "@/data/jogadores";
import { edicoesRecentes } from "@/data/edicoes";
import { proxima } from "@/data/proxima";
import { fichaDe, todasAsFichas } from "@/lib/calculos";
import { formatarData } from "@/lib/datas";

export const metadata: Metadata = { title: "Elenco" };

function Grade({ children }: { children: React.ReactNode }) {
  return <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{children}</div>;
}

export default function Elenco() {
  const todas = todasAsFichas();

  // Próxima edição: na ordem das posições, com número e posição.
  const atual: Aba = {
    id: "proxima",
    rotulo: proxima.nome,
    detalhe: proxima.dataConfirmada ? formatarData(proxima.dataConfirmada) : "Próximo desafio",
    conteudo: (
      <Grade>
        {proxima.elenco.map((c) => (
          <CardJogador
            key={c.jogador}
            f={fichaDe(acharJogador(c.jogador)!)}
            edicao={{ numero: c.numero, apelido: c.apelido, posicoes: c.posicoes }}
          />
        ))}
      </Grade>
    ),
  };

  // Edições já jogadas: número e gols de cada jogador naquela edição.
  const passadas: Aba[] = edicoesRecentes.map((e) => ({
    id: e.slug,
    rotulo: e.nome,
    detalhe: e.mes,
    conteudo: (
      <Grade>
        {[...e.elenco]
          .sort((a, b) => (b.gols ?? 0) - (a.gols ?? 0) || (a.numero ?? 999) - (b.numero ?? 999))
          .map((c) => {
            const f = fichaDe(acharJogador(c.jogador)!);
            return (
              <CardJogador
                key={c.jogador}
                f={f}
                edicao={{
                  numero: c.numero,
                  apelido: c.apelido,
                  gols: c.gols ?? 0,
                  posicoes: c.posicoes,
                  estreia: f.participacoes[0]?.edicao.slug === e.slug,
                }}
              />
            );
          })}
      </Grade>
    ),
  }));

  const historico: Aba = {
    id: "todos",
    rotulo: "Todos",
    detalhe: `${todas.length} jogadores`,
    conteudo: (
      <Grade>
        {todas.map((f) => (
          <CardJogador key={f.slug} f={f} />
        ))}
      </Grade>
    ),
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <Titulo sobre="Elenco" sub={`${todas.length} jogadores já vestiram a camisa do Halcones. Escolha a competição.`}>
        Quem já voou com a gente
      </Titulo>
      {/* A aba da próxima edição só aparece quando já houver convocados. */}
      <Abas abas={[...(proxima.elenco.length > 0 ? [atual] : []), ...passadas, historico]} />
    </div>
  );
}
