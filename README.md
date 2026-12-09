# GEMA — site web initial

Cette première version est un site statique HTML/CSS/JavaScript, sans base de données ni frais d'hébergement obligatoires.

## Prévisualiser
Ouvrez `index.html` dans un navigateur. Pour tester les liens et les pages d'articles, gardez toute l'arborescence du dossier.

## Publier gratuitement avec Cloudflare Pages
1. Créez un compte sur https://github.com/ et un dépôt nommé `gema`.
2. Importez tout le contenu de ce dossier dans le dépôt (le fichier `index.html` doit être à la racine).
3. Créez un compte sur https://dash.cloudflare.com/ .
4. Dans Workers & Pages, créez une application Pages en connectant le dépôt GitHub.
5. Pour un site HTML statique, laissez la commande de build vide et choisissez `/` comme répertoire de sortie.
6. Déployez. Cloudflare attribuera une adresse `*.pages.dev`.

## Avant une mise en ligne publique
- Remplacez `contact@gema.example` par une vraie adresse.
- Complétez les mentions légales et la politique de confidentialité.
- Vérifiez les droits des images et contenus que vous ajouterez.
- Les trois articles fournis sont des exemples de départ à relire et enrichir.
- Les emplacements publicitaires sont uniquement réservés : aucun compte AdSense ni publicité n'est activé.
- N'ajoutez pas de code AdSense avant l'approbation et la configuration appropriée.

## Modifier les articles
Les articles de démonstration se trouvent dans `articles/`. Pour ajouter un article, créez une page HTML en suivant la structure d'une page existante, puis ajoutez une carte dans `index.html`.
