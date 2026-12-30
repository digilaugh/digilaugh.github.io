# Portfolio — Ilyas Elqarfi

Un site statique d'une page : `index.html`, une feuille de style, un petit script.
Pas de framework, pas d'étape de build, aucune requête vers un serveur extérieur.
Les polices sont dans le dépôt. Tout compris (HTML, CSS, script, quatre fichiers de
polices, icône), la page pèse 103 Ko, soit moins qu'une seule photo de téléphone.

---

## 1. Ce qu'il y a à vérifier avant de publier

Plus rien à remplacer : le site ne contient que des informations réelles.

| Quoi | Valeur |
| --- | --- |
| E-mail | `ilyaselqarfi@gmail.com` |
| LinkedIn | `linkedin.com/in/ilyas-elqarfi-901667355` |
| GitHub | `github.com/digilaugh` |
| CV | `cv.pdf`, à la racine du dépôt, une page A4 en français |

Si l'adresse du dépôt change, seul le lien GitHub de la section Contact est à
ajuster (`index.html`, ligne « GitHub »).

Deux détails à vérifier aussi, parce que ce sont tes données :

- la date du stage (19 avril – 19 mai 2027) apparaît dans la fiche et dans Contact ;
- le stage chez OCP Group est daté 2025, sans mois.

---

## 2. Publier sur GitHub Pages

### A. Dépôt « utilisateur » (adresse la plus courte)

L'adresse finale sera `https://TON-PSEUDO.github.io`.

1. Sur GitHub : **New repository**. Nom du dépôt : `TON-PSEUDO.github.io`
   (exactement ton nom d'utilisateur, en minuscules). Visibilité : **Public**. Ne rien cocher d'autre.
2. Dans ce dossier, en ligne de commande :

   ```bash
   git init -b main
   git add .
   git commit -m "Portfolio"
   git remote add origin https://github.com/TON-PSEUDO/TON-PSEUDO.github.io.git
   git push -u origin main
   ```

   (Si `git` demande un mot de passe, c'est un **token** GitHub, pas ton mot de passe de compte :
   Settings → Developer settings → Personal access tokens.)

3. Sur GitHub : **Settings → Pages**. Sous *Build and deployment* :
   Source = **Deploy from a branch**, Branch = **main**, dossier = **/ (root)**. **Save**.
4. Attends une à deux minutes, recharge la page *Pages* : l'adresse apparaît en haut.
   C'est `https://TON-PSEUDO.github.io`.

### B. Dépôt de projet (si tu préfères un autre nom)

Même chose, mais le dépôt peut s'appeler `portfolio`, et l'adresse devient
`https://TON-PSEUDO.github.io/portfolio/`. Les liens du site sont relatifs
(`assets/style.css`, pas `/assets/style.css`), donc rien à modifier.

### Si la page affiche le README au lieu du site

C'est que la branche ou le dossier est mal choisi dans *Settings → Pages*.
Remets `main` + `/ (root)`.

Le fichier `.nojekyll` est déjà là : il empêche GitHub de faire passer le site
par Jekyll, qui n'a rien à y faire.

---

## 3. Vérifier en local avant de pousser

```bash
cd portfolio
python3 -m http.server 8000
```

Puis ouvre `http://localhost:8000`. (Ouvrir `index.html` directement par double-clic
fonctionne aussi, mais le serveur local est plus proche de la réalité.)

Pour vérifier le rendu à l'impression, `Ctrl+P` / `Cmd+P` : le site a une version
papier propre, sans barre de navigation, en trois pages.

---

## 4. Les fichiers

```
portfolio/
├── index.html                     tout le contenu (4 sections)
├── assets/
│   ├── style.css                  tout le style, variables en haut dans :root
│   ├── main.js                    horloge, apparition des blocs, barre de progression
│   ├── favicon.svg                l'icône de l'onglet
│   └── fonts/
│       ├── InstrumentSerif-Regular.woff2    titres
│       ├── PlexMono-Regular.woff2           étiquettes, dates, code
│       ├── PlexMono-Medium.woff2
│       ├── PlexSans-Regular.woff2           texte courant
│       └── LICENSES.md                      licences des polices
├── cv.pdf                         le CV français, lié depuis Contact
├── .nojekyll                      pour GitHub Pages
└── README.md                      ce fichier
```

## 5. Modifier

- **Un texte** : tout est dans `index.html`, en clair, section par section
  (`id="a-propos"`, `id="travaux"`, `id="formation"`, `id="contact"`).
- **Les couleurs, la taille du texte, la largeur** : en haut de `assets/style.css`,
  dans `:root`. Par exemple `--accent` est l'orange, `--wrap` la largeur de page.
- **Ajouter un travail** : copie un bloc `<article class="work" data-reveal>` et
  change le numéro (`T.04`), le titre, la ligne `stack` et le paragraphe.
- **L'animation** : tout est en CSS, dans `assets/style.css` (cherche `--e-out`,
  `--t-slow`, `.h1-w`, `[data-reveal]`). Le script ne fait qu'ajouter la classe
  `is-in` quand un bloc entre dans l'écran. Supprime le bloc
  `@media (prefers-reduced-motion:reduce)` et le site devient entièrement statique.
- **Ajouter une section** : copie une `<section class="sec">`, donne-lui un `id`,
  et ajoute le lien correspondant dans la barre du haut.

## 6. Polices

Instrument Serif, IBM Plex Mono et IBM Plex Sans, sous SIL Open Font License 1.1.
Sous-ensembles latins, hébergés avec le site : voir `assets/fonts/LICENSES.md`.

## 7. Ce qui a été vérifié, et ce qui ne l'a pas été

Vérifié : rendu à 1440, 900 et 390 px de large, version imprimée (trois pages A4,
fond blanc, rien de coupé), aucune requête externe, navigation au clavier,
`prefers-reduced-motion` (tout est posé, rien ne bouge), animations mesurées à
60 images par seconde, et le contenu qui reste visible si le JavaScript ne se charge pas.

Pas vérifié : la publication réelle sur un dépôt GitHub (aucun dépôt n'a été créé),
et le rendu sur un vrai téléphone (les captures viennent d'un navigateur redimensionné).
