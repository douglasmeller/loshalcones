"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";

export type Aba = { id: string; rotulo: string; detalhe?: string; conteudo: React.ReactNode };

// Abas com a mesma barrinha dourada deslizante da navegação.
// A aba aberta fica no endereço (#id), para dar para mandar o link direto.
export default function Abas({ abas }: { abas: Aba[] }) {
  const [ativa, setAtiva] = useState(abas[0].id);
  const botoes = useRef(new Map<string, HTMLButtonElement>());
  const [barra, setBarra] = useState({ left: 0, width: 0 });
  const [pronta, setPronta] = useState(false);

  useEffect(() => {
    const doEndereco = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (abas.some((a) => a.id === id)) setAtiva(id);
    };
    doEndereco();
    window.addEventListener("hashchange", doEndereco);
    return () => window.removeEventListener("hashchange", doEndereco);
  }, [abas]);

  useLayoutEffect(() => {
    const medir = () => {
      const el = botoes.current.get(ativa);
      if (el) setBarra({ left: el.offsetLeft, width: el.offsetWidth });
    };
    medir();
    const id = requestAnimationFrame(() => setPronta(true));
    window.addEventListener("resize", medir);
    document.fonts?.ready.then(medir);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("resize", medir);
    };
  }, [ativa]);

  function abrir(id: string) {
    setAtiva(id);
    history.replaceState(null, "", `#${id}`);
  }

  return (
    <div>
      <div className="-mx-4 overflow-x-auto px-4">
        <div role="tablist" className="relative flex min-w-max gap-1 border-b border-line">
          {abas.map((a) => (
            <button
              key={a.id}
              ref={(el) => {
                if (el) botoes.current.set(a.id, el);
                else botoes.current.delete(a.id);
              }}
              role="tab"
              aria-selected={a.id === ativa}
              onClick={() => abrir(a.id)}
              className={`px-4 pb-3 pt-2 text-left transition-colors duration-300 ${
                a.id === ativa ? "text-gold" : "text-muted hover:text-foreground"
              }`}
            >
              <span className="block font-display text-sm font-semibold uppercase sm:text-base">{a.rotulo}</span>
              {a.detalhe && <span className="block text-[11px] text-muted">{a.detalhe}</span>}
            </button>
          ))}
          <span
            aria-hidden
            className={`nav-barra pointer-events-none absolute -bottom-px h-[3px] rounded-full ${pronta ? "nav-barra-animada" : ""}`}
            style={{ transform: `translateX(${barra.left}px)`, width: barra.width }}
          />
        </div>
      </div>
      {abas.map((a) => (
        <div key={a.id} role="tabpanel" hidden={a.id !== ativa} className="entrada-pagina pt-8">
          {a.conteudo}
        </div>
      ))}
    </div>
  );
}
