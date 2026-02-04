# CV Master Pro

Une petite application front-end (HTML/CSS/JS) pour générer des CV professionnels avec prévisualisation en temps réel, plusieurs templates et thèmes, et export PDF.

**Résumé**

- **Nom** : CV Master Pro
- **But** : Permettre à un utilisateur de remplir des informations personnelles, expériences, formations, projets, certifications, compétences et langues, choisir un template et un thème, puis générer/exporter un CV professionnel.

**Fonctionnalités principales**

- Interface de saisie structurée (sections accordéon, cartes dynamiques pour expériences/formation/projets...)
- 3 templates visuels : sidebar, header, standard
- Plusieurs thèmes de couleurs (bleu, gris, marron, vert, bordeaux, noir)
- Prévisualisation en temps réel du CV (`#cv-preview`) avec mise à l'échelle A4
- Ajout / suppression dynamique d'éléments (expériences, formations, projets, certifications, compétences, langues)
- Réorganisation des sections via boutons de déplacement
- Mode "1 Page Strict" pour forcer la mise en page sur une seule page
- Support multilingue (français / anglais) via l'objet `translations` dans `app.js`
- Date picker personnalisé (intégration prévue avec `flatpickr`)
- Export PDF (fonctionnalité implémentée côté JS dans `initPdfExport` / `exportToPDF`)

**Structure du projet**

- [index.html](index.html) — interface utilisateur
- [app.js](app.js) — logique principale : état `cvData`, gestion du formulaire, génération HTML des templates, export PDF
- [styles.css](styles.css) — styles globaux, variables CSS, thèmes, templates (sidebar, header, standard), responsive et styles d'impression
- [README.md](README.md) — ce fichier

**Points d'implémentation / détails techniques**

- L'état central est l'objet `cvData` défini dans `app.js` (données personnelles, listes dynamiques, template, thème, langue, ordre des sections).
- Les traductions sont gérées par l'objet `translations` (FR/EN) et appliquées dynamiquement aux labels/placeholders.
- Les templates sont générés par des fonctions : `generateSidebarTemplate()`, `generateHeaderTemplate()`, `generateStandardTemplate()` et injectées dans le DOM par `updatePreview()`.
- Les thèmes utilisent des variables CSS déclarées dans `:root` (ex. `--cv-primary`) et des classes utilitaires `theme-...` pour swithcer facilement le thème.
- Les champs dynamiques (expériences, etc.) utilisent des cartes HTML créées par JS avec des IDs uniques générés via `idCounters`.

**Dépendances attendues**

- `flatpickr` (date picker) — le code fait référence à `flatpickr` pour les champs `date-input`.
- Polices & icônes : la UI utilise probablement `Inter` et Font Awesome (`fas`, `fab`) selon les classes vues dans les templates.

Si vous ouvrez `index.html` directement, certaines APIs (par ex. `fetch`, ou l'ouverture de dialogues de fichiers) fonctionnent sans serveur. Pour éviter les soucis liés au chargement local (CORS, modules ES, ou import de dépendances), il est conseillé d'utiliser un serveur local simple.

**Exemples : lancer un serveur local (optionnel)**

- Avec Node (http-server) :

```bash
npx http-server . -c-1  # sert le dossier courant
```

- Avec Python 3 :

```bash
cd "c:\Users\hp\Documents\Develloper\Money Project\cv real work app"
python -m http.server 8000
# puis ouvrir http://localhost:8000
```

**Personnalisation rapide**

- Modifier les couleurs par défaut : ajuster `:root` dans `styles.css` (variables `--theme-*` et `--primary-color`).
- Ajouter/supprimer un template : éditer/ajouter une fonction de génération dans `app.js` et prévoir la classe CSS correspondante dans `styles.css`.
- Traductions : étendre l'objet `translations` dans `app.js` pour d'autres langues.

**Conseils de développement**

- Lors d'ajouts importants, testez d'abord l'affichage via `updatePreview()` après mise à jour de `cvData`.
- Pour l'export PDF, vérifiez la présence des librairies JS nécessaires (ex. `html2pdf`, `jsPDF`) si la génération utilise une de ces bibliothèques.

**Contribution & licence**

- Contribuez via pull requests : ajouter des tests manuels et garder les changements CSS/JS isolés.
- Licence : aucun fichier de licence fourni — ajouter une licence (MIT/Apache/etc.) selon besoin.

---

"# ML" 
"# CV-App-generator" 
"# CV-App-generator" 
