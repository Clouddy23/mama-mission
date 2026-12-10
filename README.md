# M.A.M.A — Opération ultra confidentielle

Mini-site interactif pour Adelinouch et Bloup, conçu en HTML, CSS et JavaScript **sans framework ni installation npm**. Le jeu est personnalisable dans VS Code et hébergeable gratuitement sur GitHub Pages.

## 1. Ouvrir et tester dans VS Code

1. Décompresser `mama-mission.zip`.
2. Dans **VS Code → Fichier → Ouvrir le dossier**, ouvrir `mama-mission` (contenant `index.html`).
3. Pour tester avec un serveur local :
   - Si tu as l'extension **Live Server** (facultative) : clic droit sur `index.html` → **Open with Live Server**.
   - Sinon, dans le terminal intégré VS Code, exécuter `python3 -m http.server 8000` (ou `python -m http.server 8000`) puis ouvrir `http://localhost:8000`.
4. Tester les deux versions :
   - `http://localhost:8000/?agent=adelinouch`
   - `http://localhost:8000/?agent=bloup`

Le code de la page 2 est **LARDON**. La dernière question de Bloup accepte plusieurs réponses et **les trois choix sont corrects**. La fin génère une attestation PDF.

## 2. Personnaliser

- `script.js` : tout en haut, objet `AGENTS` pour les prénoms, photos, anecdotes et messages. La section `COMMON_QUESTIONS` gère les deux premières questions communes.
- `styles.css` : couleurs et styles. Les couleurs sont définies au début du fichier (`:root`).
- `assets/` : vraies photos choisies dans les archives. Pour remplacer une photo, remplacer son fichier ou modifier son chemin dans `script.js`.
- `index.html` : en-tête du site et éléments de structure.

**Important :** on utilise des chemins d'images **relatifs**, pas `/assets/...`, afin que le site fonctionne aussi sur `https://pseudo.github.io/nom-du-depot/`.

## 3. Publier gratuitement sur GitHub Pages (sans terminal)

1. Se connecter sur [github.com](https://github.com).
2. Cliquer sur **New repository** (ou **+ → New repository**).
3. Nom conseillé : `mission-mama`.
4. Choisir **Public** (nécessaire pour GitHub Pages avec un compte GitHub gratuit).
5. Cliquer sur **Create repository**.
6. Dans le dépôt, cliquer sur **Add file → Upload files**. Importer **le contenu** du dossier `mama-mission` : `index.html`, `styles.css`, `script.js`, `favicon.svg`, `.nojekyll` et le dossier `assets`. Ne pas importer seulement un ZIP.
7. Cliquer sur **Commit changes**.
8. Dans le dépôt, aller à **Settings → Pages**.
9. Sous **Build and deployment**, choisir **Deploy from a branch** ; sélectionner `main`, `/(root)`, puis **Save**.
10. Une fois la publication terminée, récupérer l'URL affichée dans **Settings → Pages**.

Pour un nom de dépôt `mission-mama`, ton site aura habituellement cette forme :

`https://TON-PSEUDO.github.io/mission-mama/`

### Les deux liens à envoyer

`https://TON-PSEUDO.github.io/mission-mama/?agent=adelinouch`

`https://TON-PSEUDO.github.io/mission-mama/?agent=bloup`

Pour vérifier, ouvre chaque lien dans une fenêtre de navigation privée ou depuis un téléphone.

## 4. Mettre à jour après modification

Modifie les fichiers dans VS Code, puis réimporte les fichiers actualisés sur GitHub (ou utilise Git depuis VS Code : **Source Control → Commit → Sync Changes** après avoir cloné le dépôt). GitHub Pages republie automatiquement les changements sur `main`.

## 5. Confidentialité — à lire avant publication

- GitHub Pages est un site **public**. Avec GitHub Free, le dépôt et son contenu le sont aussi.
- Le paramètre `?agent=adelinouch` ou `?agent=bloup` **personnalise le jeu mais ne protège pas** les photos ni les messages. Une personne peut consulter le dépôt public, deviner l'autre lien et voir les photos.
- La balise `noindex` demande aux moteurs de ne pas indexer le site, **mais ne constitue aucune protection d'accès**.
- Les photos fournies incluent de vraies personnes. Vérifie que tu es à l'aise avec leur exposition et, si nécessaire, demande leur accord. Évite les images d'enfants ou trop personnelles.
- Ce mini-site n'enregistre aucune réponse sur un serveur : le bouton « Envoyer ma réponse » ouvre un partage à confirmer par la personne. Il ne s'agit pas d'une notification automatique.
- N'ajoute aucun mot de passe réel ni information sensible dans les fichiers du dépôt.

Si tu veux de vrais liens privés avec un mot de passe, il faudra un hébergement avec authentification plutôt qu'un simple GitHub Pages public.

## Structure

```
mama-mission/
├── index.html
├── styles.css
├── script.js
├── favicon.svg
├── .nojekyll
├── .gitignore
├── README.md
└── assets/
    ├── adeline-archive-01.webp … 04.webp
    ├── anais-archive-01.webp … 04.webp
    └── mama-archive-01.webp … 02.webp
```
