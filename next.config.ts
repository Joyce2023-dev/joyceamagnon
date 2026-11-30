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
  // --- Configuration pour GitHub Pages ---
  output: 'export', // Génère le dossier 'out' pour le statique
  basePath: '/joyceamagnon', // Nom de votre dépôt
  assetPrefix: '/joyceamagnon/', // Pour que les fichiers CSS/JS soient bien trouvés
  images: {
    unoptimized: true, // Obligatoire pour l'export statique
  },
  trailingSlash: true, // Évite les erreurs 404 sur les sous-pages

  // --- Configuration d'origine (Tailwind & Next.js 16) ---
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;