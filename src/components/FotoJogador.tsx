import Image from "next/image";
import { clube } from "@/data/clube";

// Foto recortada (sem fundo) sobre um fundo vinho e preto, com o número grande atrás.
// Sem foto: escudo apagado + número, pronto para receber a imagem depois (é só preencher "foto").
// O tamanho vem do elemento pai (use aspect-* nele).
export default function FotoJogador({
  foto,
  numero,
  alt,
  sizes,
  priority,
  numeroGrande = "text-[7rem]",
}: {
  foto?: string;
  numero?: number;
  alt: string;
  sizes: string;
  priority?: boolean;
  numeroGrande?: string;
}) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-[radial-gradient(ellipse_at_50%_25%,#5c1218_0%,#2a0a0d_45%,#0d0a0a_100%)]">
      {/* Listras diagonais discretas, no estilo do uniforme. */}
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(115deg,var(--gold)_0_2px,transparent_2px_22px)]"
      />
      {foto ? (
        <>
          {numero !== undefined && (
            <span
              aria-hidden
              className={`pointer-events-none absolute left-3 top-1 font-display font-extrabold leading-none text-gold/20 ${numeroGrande}`}
            >
              {numero}
            </span>
          )}
          <Image
            src={foto}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-contain object-bottom drop-shadow-[0_8px_20px_rgba(0,0,0,0.55)] transition-transform duration-700 group-hover:scale-105"
          />
        </>
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <Image src={clube.escudo} alt="" width={200} height={200} aria-hidden className="absolute w-3/5 opacity-[0.08] grayscale" />
          <span
            role="img"
            aria-label={`${alt}, ainda sem foto`}
            className="relative font-display text-7xl font-extrabold texto-ouro opacity-90 transition-transform duration-500 group-hover:scale-110"
          >
            {numero ?? "–"}
          </span>
        </div>
      )}
      {/* Base escura para o nome embaixo não brigar com a camisa. */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-1/5 bg-gradient-to-t from-black/50 to-transparent" />
    </div>
  );
}
