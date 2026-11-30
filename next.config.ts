// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   /* config options here */
//   experimental: {
//     agentFeedback: true,
//   },
//   cacheComponents: true,
//   partialPrefetching: true,
//   turbopack: {
//     rules: {
//       "*.css": {
//         loaders: ["@tailwindcss/turbopack"],
//         as: "*.css",
//       },
//     },
//   },
// };

// export default nextConfig;


import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export', // Génère le site statique dans le dossier 'out'
  images: {
    unoptimized: true, // Nécessaire car l'optimisation d'images ne fonctionne pas en statique
  },
  basePath: '/joyceamagnon', // Le nom de votre dépôt GitHub
  assetPrefix: '/joyceamagnon/', // Pour que les assets (CSS, JS) se chargent correctement
  trailingSlash: true, // Recommandé pour éviter les erreurs 404 sur les sous-pages
};

export default nextConfig;