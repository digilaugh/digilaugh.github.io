# Portfolio — Ilyas Elqarfi

Site personnel d'Ilyas Elqarfi, étudiant en deuxième année d'Infrastructure Digitale,
option Cybersécurité, à la Cité des Métiers et des Compétences (CMC) de Marrakech-Safi.

En ligne : https://digilaugh.github.io/

## Ce que c'est

Une page statique en français : à propos, trois travaux, formation, contact.
Pas de blog, pas de writeups, pas de framework.

## Les fichiers

    index.html            la page, seule page du site
    assets/style.css      tout le style, y compris le rendu imprimé
    assets/main.js        le mouvement : révélations au défilement, barre de
                          progression, repère de section, horloge de Ben Guerir
    assets/favicon.svg    l'icône
    assets/fonts/         quatre woff2, trois familles ; licences dans LICENSES.md
    cv.pdf                le CV en français, une page A4, lié depuis Contact
    .nojekyll             empêche GitHub Pages de faire passer le site par Jekyll

## Comment c'est fait

HTML, CSS et JavaScript écrits à la main. Aucune étape de build, aucune dépendance
chargée à l'exécution, aucune bibliothèque : le site se lit tel quel.

Le mouvement ne touche que `transform` et `opacity`, et `prefers-reduced-motion`
donne une version entièrement statique. Le style d'impression est dans
`assets/style.css` (`@media print`).

## Publication

Le site est publié par GitHub Pages depuis la branche `main`, à la racine du dépôt.
Un push sur `main` met le site en ligne : pas de workflow, pas d'action à lancer.

Pour mettre à jour le site : modifier les fichiers, committer, pousser sur `main`.

## Contact

- ilyaselqarfi@gmail.com
- linkedin.com/in/ilyas-elqarfi-901667355
- github.com/digilaugh
