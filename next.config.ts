import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "Edições" virou "Competições": os links antigos continuam funcionando.
  async redirects() {
    return [
      { source: "/edicoes", destination: "/competicoes", permanent: true },
      { source: "/edicoes/:slug", destination: "/competicoes/:slug", permanent: true },
    ];
  },
};

export default nextConfig;
