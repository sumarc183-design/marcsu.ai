SITE PERSONNEL — GUIDE DE PERSONNALISATION
============================================

Ce site est un site statique (HTML / CSS / JS), sans backend ni build tool.
Il s'ouvre directement en local (double-clic sur index.html) et peut être
déployé tel quel sur n'importe quel hébergement statique (GitHub Pages,
Netlify, Vercel, OVH, etc.).

STRUCTURE
---------
index.html          Page d'accueil (hero, services, projets récents, CTA)
about.html          À propos (bio, parcours, compétences)
portfolio.html      Portfolio avec filtre par catégorie
blog.html           Liste des articles de blog
blog-post-1/2/3.html  Articles complets (à dupliquer pour en ajouter d'autres)
contact.html        Page de contact avec formulaire
css/style.css       Toutes les styles (variables de couleurs en haut du fichier)
js/script.js        Menu mobile, animations au scroll, filtre portfolio, formulaire
images/             Visuels placeholder en SVG (à remplacer par vos propres photos)

À PERSONNALISER EN PRIORITÉ
----------------------------
1. Remplacez "Votre Nom" par votre vrai nom dans toutes les pages
   (logo, titres <title>, footer, hero).
2. Remplacez images/avatar.svg par une vraie photo (avatar.jpg, avatar.png...)
   et mettez à jour le chemin dans index.html et about.html.
3. Remplacez les images/project-*.svg par des captures d'écran réelles
   de vos projets dans portfolio.html et index.html.
4. Mettez à jour vos vraies coordonnées dans contact.html et le footer
   (email, téléphone, réseaux sociaux — remplacez les liens "#").
5. Réécrivez les textes de bio, d'expérience et de compétences dans
   about.html avec votre parcours réel.
6. Remplacez ou complétez les articles de blog par vos propres contenus.
7. Le formulaire de contact est une démo côté client uniquement (aucun
   email n'est réellement envoyé). Pour le rendre fonctionnel sans
   backend, vous pouvez utiliser un service gratuit comme Formspree
   (https://formspree.io) ou Netlify Forms si vous hébergez sur Netlify.

CHANGER LES COULEURS
---------------------
Toutes les couleurs sont définies en haut de css/style.css dans le bloc
":root { ... }". Modifiez --accent et --accent-2 pour changer la couleur
d'accent du site (actuellement bleu → violet).

DÉPLOYER SUR GITHUB PAGES
---------------------------
1. Placez tous ces fichiers à la racine de votre dépôt
   (ou dans un dossier /docs selon votre configuration).
2. Activez GitHub Pages dans Settings > Pages du dépôt.
3. Le site sera disponible à l'adresse
   https://votre-utilisateur.github.io/nom-du-depot/

Bon courage pour la suite de la personnalisation !
