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


// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   // --- Configuration pour GitHub Pages ---
//   output: 'export', // Génère le dossier 'out' pour le statique
//   basePath: '/joyceamagnon', // Nom de votre dépôt
//   assetPrefix: '/joyceamagnon/', // Pour que les fichiers CSS/JS soient bien trouvés
//   images: {
//     unoptimized: true, // Obligatoire pour l'export statique
//   },
//   trailingSlash: true, // Évite les erreurs 404 sur les sous-pages

//   // --- Configuration d'origine (Tailwind & Next.js 16) ---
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


// import type { NextConfig } from "next";

// const isProd = process.env.NODE_ENV === 'production';
// const repoName = 'joyceamagnon'; // Votre nom de dépôt

// const nextConfig: NextConfig = {
//   output: 'export',
//   images: {
//     unoptimized: true,
//   },
//   trailingSlash: true,
//   // N'applique le chemin de base qu'en production
//   basePath: isProd ? `/${repoName}` : '',
//   assetPrefix: isProd ? `/${repoName}/` : '',
  
//   // Configuration pour Tailwind CSS v4 avec Turbopack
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

const repoName = "joyceamagnon";
const basePath = process.env.NODE_ENV === "production" ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;