# Portfolio — Mohammed-Houssam Khedaoui

Portfolio de mon BTS SIO option SISR au lycée La Joliverie (Saint-Sébastien-sur-Loire, 2025-2027).
Il rassemble ma formation, mon stage de première année à La Poste, les compétences du référentiel,
ma veille sur les rançongiciels et le phishing, et mon CV.

Site public : <https://khedaouimohammed936-code.github.io/portfolio-bts-sio-sisr/>

## Pages

- **Accueil** : présentation, parcours, sommaire du portfolio, comment le site est fait.
- **Réalisations** : fiches des travaux pratiques (en cours de rédaction).
- **Formation** : le BTS SIO, l'établissement, les deux options, les certifications visées.
- **Entreprise** : le stage de première année et ce qu'il a permis de voir.
- **Compétences** : le tableau de synthèse et les dix compétences du référentiel, avec leur code.
- **Veille** : un sujet, des sources datées, des notes et les questions qu'un jury peut poser.
- **CV** : la version web, imprimable, avec le PDF téléchargeable.

## Technique

Site statique, sans base de données ni compte utilisateur.

- React et TypeScript, construits avec Vite.
- Tailwind CSS v4 pour les styles, `motion` pour les animations (désactivées si
  `prefers-reduced-motion` est demandé par le système).
- `src/worker/index.ts` est le handler Worker utilisé pour un déploiement Cloudflare ;
  sur GitHub Pages, seul le build statique de `dist/client` est publié.
- Les feuilles d'impression sont dans `src/styles.css` : menu, pied de page et boutons
  disparaissent, le texte passe en noir sur blanc.

## Modifier le contenu

- `src/data/site.ts` : nom, coordonnées, parcours, formation, stages, référentiel,
  annexes et navigation.
- `src/data/veille.ts` : chiffres clés, sources, synthèses, notes datées, questions de jury.
- `public/documents/` : les PDF (le CV).
- `public/images/` : les images des fiches de réalisation.

## Développement

```sh
bun install
bun run dev        # http://localhost:5173
bun run typecheck  # tsc --noEmit
bun run build      # dist/client (statique) + dist/portfolio/index.js (Worker)
```

## Publication

Chaque push sur `main` déclenche `.github/workflows/pages.yml` : installation des
dépendances, `typecheck`, `build` avec la base `/portfolio-bts-sio-sisr/`, copie de
`index.html` en `404.html` pour que les routes profondes fonctionnent, puis publication
de la branche `gh-pages`. Si le typecheck ou le build échoue, rien n'est publié.
