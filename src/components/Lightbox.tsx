"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

export type ImagemGaleria = {
  src: string;
  alt: string;
  largura: number;
  altura: number;
  legenda?: string;
};

// Grade de miniaturas que abrem em tela cheia. Fecha com Esc, clique fora ou no X;
// setas do teclado (ou os botões) passam para a próxima.
export default function Lightbox({
  imagens,
  colunas = "grid-cols-1 sm:grid-cols-3",
  semLegendaNaGrade,
}: {
  imagens: ImagemGaleria[];
  colunas?: string;
  // A legenda aparece só na tela cheia (útil quando a página já mostra o texto ao lado).
  semLegendaNaGrade?: boolean;
}) {
  const [aberta, setAberta] = useState<number | null>(null);

  const fechar = useCallback(() => setAberta(null), []);
  const passar = useCallback(
    (delta: number) =>
      setAberta((i) =>
        i === null ? i : (i + delta + imagens.length) % imagens.length,
      ),
    [imagens.length],
  );

  useEffect(() => {
    if (aberta === null) return;
    const tecla = (e: KeyboardEvent) => {
      if (e.key === "Escape") fechar();
      if (e.key === "ArrowRight") passar(1);
      if (e.key === "ArrowLeft") passar(-1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", tecla);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", tecla);
    };
  }, [aberta, fechar, passar]);

  const atual = aberta === null ? null : imagens[aberta];

  return (
    <>
      <div className={`grid gap-4 ${colunas}`}>
        {imagens.map((img, i) => (
          <figure key={img.src} data-revelar>
            <button
              type="button"
              onClick={() => setAberta(i)}
              className="botao group relative block w-full overflow-hidden rounded-lg borda-ouro"
              aria-label={`Ampliar: ${img.alt}`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                width={img.largura}
                height={img.altura}
                sizes="(min-width: 640px) 33vw, 100vw"
                className="h-auto w-full transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute bottom-2 right-2 rounded bg-black/70 px-2 py-1 text-[11px] text-gold opacity-0 transition-opacity group-hover:opacity-100">
                Ampliar ⤢
              </span>
            </button>
            {img.legenda && !semLegendaNaGrade && (
              <figcaption className="mt-2 text-sm text-muted">
                {img.legenda}
              </figcaption>
            )}
          </figure>
        ))}
      </div>

      {/* Abre direto no <body>: dentro da página, a animação de entrada faz o "fixed"
          se prender à página inteira em vez da tela, e a imagem aparecia fora do lugar. */}
      {atual &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={atual.alt}
            onClick={fechar}
            className="lightbox fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          >
            <Image
              src={atual.src}
              alt={atual.alt}
              width={atual.largura}
              height={atual.altura}
              sizes="100vw"
              onClick={(e) => e.stopPropagation()}
              className="lightbox-imagem max-h-[80vh] w-auto max-w-full rounded-lg object-contain shadow-2xl"
            />
            {atual.legenda && (
              <p
                onClick={(e) => e.stopPropagation()}
                className="absolute inset-x-4 bottom-10 mx-auto max-w-2xl text-center text-sm text-foreground/90"
              >
                {atual.legenda.split("\n")[0]}
              </p>
            )}
            <button
              type="button"
              onClick={fechar}
              aria-label="Fechar"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-xl text-foreground hover:border-gold hover:text-gold"
            >
              ×
            </button>
            {imagens.length > 1 && (
              <>
                <BotaoSeta lado="esquerda" onClick={() => passar(-1)} />
                <BotaoSeta lado="direita" onClick={() => passar(1)} />
                <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-xs text-muted">
                  {aberta! + 1} / {imagens.length}
                </p>
              </>
            )}
          </div>,
          document.body,
        )}
    </>
  );
}

function BotaoSeta({
  lado,
  onClick,
}: {
  lado: "esquerda" | "direita";
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      aria-label={lado === "esquerda" ? "Imagem anterior" : "Próxima imagem"}
      className={`absolute top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-line bg-card/80 text-2xl text-foreground hover:border-gold hover:text-gold ${
        lado === "esquerda" ? "left-3" : "right-3"
      }`}
    >
      {lado === "esquerda" ? "‹" : "›"}
    </button>
  );
}
