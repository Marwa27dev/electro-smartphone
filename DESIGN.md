# Electro Smartphone — charte et structure

Le logo original est conservé sans modification dans un cartouche noir compact. Les fonds restent blancs ou gris très clair, avec le bleu électrique réservé aux liens, aux boutons et à quelques titres.

## Palette

| Usage | Couleur |
| --- | --- |
| Accent | #0668F9 |
| Survol et liens | #0052CC |
| Texte principal | #172033 |
| Texte secondaire | #526075 |
| Fond du catalogue | #F5F7FB |
| Bordures | #DFE6F0 |

Le blanc sur le bleu principal atteint 4,82:1 et sur le bleu de survol 6,82:1. Les associations de texte principales dépassent le seuil WCAG AA de 4,5:1 ; il ne s’agit pas d’un audit exhaustif d’accessibilité.

## Structure actuelle

La page présente un accueil avec les deux parcours achat et réparation, trois catégories issues du catalogue, les 37 marques confirmées par le propriétaire, les services de réparation, le guide interactif, les quatre produits du catalogue, deux bannières de catégories et les coordonnées du magasin. Les ancres existantes `#accueil`, `#collection`, `#reparation` et `#contact` sont conservées ; le guide utilise `#diagnostic`.

Le catalogue conserve ses filtres, la recherche, les favoris mémorisés dans le navigateur et les fiches produits. Les favoris utilisent `useSyncExternalStore` pour synchroniser le stockage sans rendu supplémentaire déclenché par un effet au montage, et fonctionnent en mémoire si le stockage est indisponible. Le formulaire prépare une demande WhatsApp que le visiteur peut relire avant de confirmer son envoi. Les coordonnées publiques sont centralisées dans `app/lib/business.ts`. Les dictionnaires de traduction existants sont conservés ; la vitrine active reste en français comme avant cette intervention.

Le guide en quatre étapes propose des zones accessibles sur un téléphone SVG et les mêmes choix sous forme de boutons. La configuration `app/data/troubleshooting.ts` regroupe les 14 symptômes et leurs indications. Les réponses restent locales au composant. La navigation vers les étapes précédentes conserve les réponses ; changer de zone efface le symptôme devenu incompatible. Le modèle et la marque sont facultatifs, avec saisie libre et options « Je ne connais pas ». Les avertissements de batterie gonflée ou de chauffe anormale apparaissent dès le choix du symptôme. Le résultat prépare un message encodé et n’ouvre WhatsApp qu’au clic du visiteur, qui doit lui-même envoyer le message.

Les petits mouvements durent 150 à 250 ms. Les transitions d’entrée des sections utilisent une amélioration CSS progressive : le contenu reste visible sans prise en charge. `prefers-reduced-motion` supprime les animations et le défilement fluide. Aucun nouveau paquet n’a été ajouté.

## Images utilisées

Le logo est stocké dans public/images/electro-smartphone-logo.png. Les photographies de produits du dossier public/images/products/ servent au catalogue, à l’accueil, aux catégories et aux bannières. L’image existante `public/images/services/ecran.png` est présentée explicitement comme une illustration de réparation, sans l’attribuer à l’atelier. L’ancien visuel composite de l’accueil est conservé comme fichier, mais n’est plus affiché.

Sources des photographies :

- https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-pro-deserttitanium-select
- https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/iphone-16-ultramarine-select-202409
- https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/airpods-pro-2-hero-select-202409
- https://store.storeimages.cdn-apple.com/4982/as-images.apple.com/is/mba13-skyblue-select-202503

## Informations à fournir par le magasin

Les prix, la devise, les stocks et les configurations ne sont pas renseignés dans le catalogue. La vitrine conserve donc « Prix sur demande » sans ajouter de promotions chiffrées, de stocks ou d’avis inventés. Les horaires doivent être confirmés ; le visiteur est invité à téléphoner avant de se déplacer.

Il manque des fiches et images réelles pour les coques, protections, câbles, chargeurs, switches et autres équipements réseau. Ces catégories ne sont pas ajoutées comme filtres vides. Une demande dédiée au matériel réseau est disponible au contact. Apple reste la seule marque représentée dans les fiches produits existantes.

Le propriétaire a fourni une liste de 37 marques dans six catégories, conservée dans `app/data/brands.ts`. Le bandeau présente toute cette liste avec des signatures typographiques, sans prétendre reproduire des logos officiels manquants. Seul Apple possède un lien vers le catalogue ; les autres marques sont présentées sans faux liens ni affirmation de partenariat officiel. Le défilement conserve une vitesse de 28 px/s et deux groupes identiques, avec pause au survol, au clavier ou par le bouton. En mouvement réduit, les 37 marques originales s’affichent sur plusieurs lignes et les copies sont masquées.

Fournir des photos authentiques de la boutique et de l’atelier, les horaires, et toute information confirmée sur les garanties ou engagements de service avant de les afficher. Les anciens fichiers `.jpg` du dossier images ne sont que de courtes URL textuelles et ne constituent pas des images utilisables. Ils ne sont pas référencés par la nouvelle vitrine.

Le numéro WhatsApp actuel est déjà configuré. Si sa configuration est supprimée ou invalide, `whatsappUrl` renvoie `#contact` ; le guide adapte son explication et ouvre le contact dans la même page.

## Vérifications du 16 octobre 2026

`npm test` exécute 19 tests avec le lanceur natif de Node.js (Node 22.18+ ; vérifié avec Node 24). Les tests couvrent les 14 symptômes, les avertissements de sécurité, les appareils inconnus, les descriptions facultatives, l’encodage du message WhatsApp et la configuration manquante du numéro. `npx tsc --noEmit` et le lint ciblé des fichiers ajoutés ou modifiés pour la vitrine passent. `npm run build` réussit avec l’accès réseau nécessaire au chargement de la police Inter déjà utilisée.

Le lint global a été exécuté. Des erreurs préexistantes restent dans les anciens composants `Testimonials.tsx`, `AnimatedSection.tsx`, `Button.tsx` et `LanguageContext.tsx`, ainsi que des avertissements dans d’autres fichiers historiques. Le lint des fichiers de cette intervention passe sans erreur.

Les contrôles dans le navigateur intégré ont validé les 14 branches et le parcours « Autre problème », les zones synchronisées, les choix requis, le retour, la remise à zéro, les modèles inconnus, le résumé et le numéro du lien WhatsApp. Les contrôles ont également validé les filtres, la recherche, les favoris conservés après rechargement, les fiches produits, leur fermeture avec Échap et le retour du focus, le sujet réparation du formulaire, et la préparation d’un message de contact. Aucun message n’a été envoyé.

Les rendus à 360, 390, 768, 1024 et 1440 pixels ne présentent ni débordement horizontal ni image cassée. Les vues mobile, tablette et ordinateur ont été inspectées. Les destinations des ancres sont valides et aucune erreur ni alerte JavaScript n’a été relevée. La présence de la règle CSS de réduction des mouvements a été vérifiée ; l’émulation du réglage système de mouvement réduit n’est pas disponible dans l’outil navigateur utilisé.
