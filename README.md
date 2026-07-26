# BlackoutStudy

Application web interactif pour transformer vos documents d'étude en fiches de révision intelligentes grâce à la méthode du texte caché (blackout).

## Qu'est-ce que fait l'application ?

- Prend en charge les fichiers PDF, DOCX et DOC.
- Extrait automatiquement le texte du document.
- Affiche le texte puis masque un pourcentage de mots selon le choix de l'utilisateur.
- Permet de révéler temporairement un mot masqué en cliquant dessus.
- Supporte la lecture audio du texte.
- Permet de télécharger le document final au format PDF ou TXT.
- Supporte l'impression directement depuis le navigateur.

## Comment fonctionne l'application ?

1. Import du fichier
   - L'utilisateur importe un fichier PDF ou Word.
   - L'application utilise `mammoth` et `pdfjs-dist` pour extraire le texte.

2. Analyse et traitement du texte
   - Le texte est découpé en tokens (mots et éléments de ponctuation) via `tokenizeText`.
   - Un ordre d'occultation est construit avec `buildRedactionOrder` pour masquer progressivement les mots.

3. Affichage du texte
   - Le texte est affiché avec les mots masqués selon le pourcentage choisi (`percent`).
   - L'utilisateur peut cliquer sur un mot noirci pour l'afficher puis cliquer à nouveau pour le masquer.

4. Fonctions complémentaires
   - Le bouton `Read aloud` active `SpeechSynthesis` pour lire le texte.
   - Export de la fiche en TXT.
   - Génération de PDF à partir du contenu affiché.
   - Impression directe depuis le navigateur.

## Principales fonctionnalités

- Interface simple et rapide.
- Support de 3 langues : arabe, français, anglais.
- Contrôle du niveau de blackout de 0% à 100%.
- Expérience interactive avec révélation temporaire des mots.
- Export flexible en PDF et TXT.
- Impression intégrée.

## Technologies utilisées

- React 19
- Vite
- TypeScript
- Tailwind CSS
- `mammoth` pour l'extraction de texte DOCX
- `pdfjs-dist` pour l'extraction de texte PDF
- `html2canvas` et `jspdf` pour générer le PDF

## Structure du projet

- `src/App.tsx` - logique principale de l'application.
- `src/components/` - composants d'interface :
  - `Header.tsx`
  - `FileUploader.tsx`
  - `PercentageControls.tsx`
  - `BlackoutText.tsx`
  - `Toolbar.tsx`
  - `GuideModal.tsx`
- `src/context/LanguageContext.tsx` - gestion de la langue.
- `src/i18n/translations.ts` - dictionnaires de traduction.
- `src/utils/` - utilitaires :
  - `fileParser.ts` pour l'extraction de texte.
  - `textProcessor.ts` pour le traitement des tokens et l'occultation.

## Lancer le projet (développement)

1. Ouvrez le projet dans le dossier `blach_out_method`.
2. Installez les dépendances :
   ```bash
   npm install
   ```
3. Lancez le serveur de développement :
   ```bash
   npm run dev
   ```
4. Ouvrez le navigateur à l'adresse :
   ```text
   http://localhost:5173
   ```

## Déployer l'application

Pour créer une version prête à la production :

```bash
npm run build
```

Vous pouvez ensuite déployer le dossier `dist/` sur une plateforme d'hébergement statique comme Vercel, Netlify ou GitHub Pages.

## Notes techniques

- L'application fonctionne entièrement côté client. Toutes les opérations sont exécutées dans le navigateur.
- `SpeechSynthesis` dépend du support du navigateur. Certaines voix ou langues peuvent ne pas être disponibles sur tous les navigateurs.
- La génération de PDF dépend de la taille du contenu et des limites du navigateur, mais fonctionne bien pour des documents de taille moyenne.

## Pourquoi ce projet est utile ?

- Il aide à réviser plus efficacement qu'une simple relecture.
- Il transforme un document en fiche de révision sans travail manuel.
- Il est utile pour les étudiants souhaitant tester leur mémoire sur les mots-clés.

## Améliorations Pro possibles

- Ajouter un vrai support du glisser-déposer (`drag and drop`) sur mobile.
- Améliorer l'extraction PDF pour gérer les documents scannés via OCR.
- Sauvegarder l'état du document et le pourcentage choisi dans `localStorage`.
- Ajouter des options de personnalisation du style du blackout.
- Optimiser l'interface pour les petits écrans et les smartphones.

---

`BlackoutStudy` est conçu pour transformer une lecture passive en révision active, avec une application claire et moderne.
