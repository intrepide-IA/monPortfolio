Portfolio Imdad ADENON - Version Restructurée

Résumé des changements

Problèmes résolus

1. Code monolithique → Séparé en modules logiques
2. Ajout de projets compliqué → Système JSON simple
3. Traductions mélangées → Gestionnaire centralisé
4. Maintenance difficile → Architecture claire et modulaire
5. Risque d'erreurs → Séparation des responsabilités

---

Nouvelle structure

```
portfolio/
├── index.html                    HTML allégé (structure uniquement)
│
├── data/
│   └── projects.json            GÉNÉRÉ — ne pas modifier à la main
│
├── js/
│   ├── main.js                  Orchestrateur principal
│   ├── projects-data.js         Gestion des projets
│   ├── translations.js          Gestion des traductions
│   ├── three-animations.js      Animations Three.js 
│   └── form-handler.js          Formulaire de contact 
│
├── css/
│   └── styles.css               Styles personnalisés
│
└── assets/
    └── images/                  Images des projets
```

---

Comment utiliser

Ajouter / modifier un projet, un article ou un texte du site

Passer par l'admin : https://imdadadenon.vercel.app/admin/
(connexion « Se connecter avec un jeton d'accès » + jeton GitHub fine-grained,
dépôt monPortfolio, permission Contents : Read and write).

- Un projet = un fichier : `content/projects/designer/<id>.json` ou `content/projects/dev/<id>.json`
  (`featured: true` = section « Projets récents », `order` = ordre d'affichage).
- `data/projects.json`, `data/projects-dev.json` et `data/blog-manifest.json` sont **générés**
  par la GitHub Action `.github/workflows/build-content.yml`. En local :
  `node scripts/build-projects.mjs` et `node scripts/build-blog-manifest.mjs`.
- Faire un `git pull` avant de travailler en local : l'admin commit directement sur main.

---

 Déplacer un projet vers "Anciens projets"

Dans l'admin, décocher « Mettre en avant » sur la fiche du projet.

---

 Modifier les traductions

Ouvrir `js/translations.js` et modifier :

```javascript
const translations = {
  fr: {
    'ma-cle': 'Mon texte en français'
  },
  en: {
    'ma-cle': 'My text in English'
  }
};
```

Dans le HTML :
```html
<p data-i18n="ma-cle">Mon texte en français</p>
```

---

 Avantages de la nouvelle structure

 Pour toi

Ajout de projet en 2 minutes (vs 30 minutes avant)
Zéro risque de casser le design
HTML propre et lisible
Maintenance facilitée
Responsive conservé

 Pour le code

Modularité : chaque fichier a un rôle précis
Réutilisabilité : facile d'ajouter de nouvelles fonctionnalités
Débogage simplifié : erreurs localisées rapidement
Lisibilité : code organisé et commenté
Performance : chargement optimisé

---

 Comparaison Avant/Après

| Action | Avant | Après |
|--------|-------|-------|
| Ajouter un projet | Modifier HTML (30 min) ⚠️ | Modifier JSON (2 min) ✅ |
| Traduction | Éparpillée dans le code 😰 | Centralisée dans 1 fichier 🎯 |
| Maintenance | Complexe et risquée 🔥 | Simple et sûre 🛡️ |
| Taille du fichier HTML | ~2000 lignes 📄 | ~500 lignes 📝 |
| Risque de bug | Élevé ⚠️ | Faible ✅ |

---

---

Exemple complet d'utilisation

Scénario : Ajouter le projet "MyApp"

1. Prendre une capture d'écran → `assets/images/myapp.png`

2. Ouvrir `data/projects.json`

3. Ajouter dans `recentProjects` :
```json
{
  "id": "myapp",
  "name": "MYAPP",
  "category": "mobile-app",
  "image": "./assets/images/myapp.png",
  "figmaLink": "https://figma.com/proto/myapp...",
  "websiteLink": null,
  "status": "in-development",
  "translations": {
    "fr": {
      "description": "Une app mobile révolutionnaire...",
      "status": "en développement"
    },
    "en": {
      "description": "A revolutionary mobile app...",
      "status": "in development"
    }
  }
}
```

4. Sauvegarder et rafraîchir la page

5. Terminé !

---

Support

Problème avec les projets ?

```bash
# Vérifier la validité du JSON
1. Aller sur https://jsonlint.com
2. Copier le contenu de projects.json
3. Cliquer "Validate JSON"
```

Problème avec les traductions ?

```javascript
// Console du navigateur (F12)
console.log(translationManager.getCurrentLanguage());
```

Problème d'affichage ?

```bash
# Vider le cache
Ctrl + Shift + R (Windows/Linux)
Cmd + Shift + R (Mac)
```

---

---

Tips

Optimise tes images avant de les ajouter (< 500 Ko)
Utilise des ID uniques et descriptifs
Garde les descriptions courtes (2-3 phrases)
Teste tes liens Figma avant d'ajouter
Fais une copie de `projects.json` avant de modifier

---

## Blog (articles)

Génération des brouillons, clés API (Gemini, etc.) et **guide complet pour publier un article** (Git / Vercel) :

→ **`scripts/README.md`**

---

Créé avec ❤️ par Imdad 
Version : 2.0 - Janvier 2025
---

 Styles Tailwind

Tailwind n'est plus chargé par CDN : `css/tailwind.css` est compilé (Tailwind v3, config `tailwind.config.js`).
Après avoir ajouté de nouvelles classes Tailwind dans le HTML ou le JS :

```
npm install
npm run build:css
```

puis committer `css/tailwind.css`.
