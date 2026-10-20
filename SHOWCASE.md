# Vitrine de catégories 3D

La vitrine remplace les trois tuiles `CategoryLinks` juste après le héros. Elle utilise les couleurs et la typographie existantes, sans dépendance supplémentaire ni modification du catalogue, des favoris, du diagnostic ou du chat.

## Organisation

- `app/data/showcase.ts` : les six textes français, images et destinations.
- `app/components/CategoryShowcase.tsx` : cartes, liens, boutons et annonces accessibles.
- `app/lib/useShowcaseRotation.ts` : navigation, gestes avec capture conditionnelle du pointeur, annulation et nettoyage.
- `app/lib/showcaseGeometry.ts` : cercle, indices continus et calculs des gestes.
- `app/showcase.css` : perspective, cercle et disposition responsive ou statique.
- `tests/showcase.test.mjs` : géométrie, bouclage, intentions horizontales/verticales, seuils de sélection, destinations et images locales.

## Géométrie et interaction

Les cartes sont espacées de 60° autour du même axe. Le rayon vaut `(largeur + espacement) / (2 × tan(π / 6))`. Un seul anneau `preserve-3d` tourne derrière une caméra CSS. Le compteur peut revenir à 01 tandis que l’angle continue de −300° à −360° : aucune remise à zéro de la transformation. Les dos sont masqués par `backface-visibility`.

Un déplacement horizontal de plus de 8 px, clairement dominant par rapport au déplacement vertical, engage la rotation. Le mouvement écrit uniquement les transformations et l’apparence des six cartes via `requestAnimationFrame`, sans rendu React à chaque déplacement. Le relâchement choisit la position la plus proche. Le clic synthétisé après un glissement est bloqué ; les activations clavier restent possibles. Le défilement vertical et le zoom sont autorisés par `touch-action: pan-y pinch-zoom`. Aucun gestionnaire de molette et aucune rotation automatique ne sont ajoutés.

Les flèches clavier fonctionnent dans la zone du carrousel. Les boutons précédent/suivant gardent leur focus ; sélectionner une carte voisine rend le focus à la zone. Seul le lien central entre dans l’ordre de tabulation. Une annonce polie suit la fin de la transition. Les minuteries, images d’animation et captures du pointeur sont nettoyées ; une annulation, une perte de focus ou un redimensionnement termine proprement le geste.

Sans JavaScript ou sans prise en charge de la 3D, les six liens restent dans une grille. `prefers-reduced-motion` utilise également une grille statique, avec tous les liens accessibles.

## Destinations et limites des visuels

Les cartes smartphones et PC appliquent les filtres existants. Protections et charge utilisent le filtre Accessoires existant. Le magasin n’a pas encore de fiches de coques ou de chargeurs : aucun faux produit ni filtre vide n’est ajouté. La carte réseau mène à la demande réseau existante du contact (`#network-enquiry`, ajout d’un identifiant sur ce bloc). La réparation mène à `#diagnostic`.

Les photos de smartphones et du MacBook proviennent du catalogue. En l’absence de photos dédiées, la protection reprend l’iPhone 16, la charge les AirPods avec leur boîtier, et le réseau le visuel informatique du MacBook. Le visuel de réparation existant est une illustration de service, pas une photo authentifiée de l’atelier. Les textes alternatifs décrivent les images réelles. Fournir des photos de coque/protection, chargeur/câble, routeur/switch et une photo authentique de réparation permettra de remplacer ces fichiers sans modifier le composant. Aucune image de référence n’était jointe au brief textuel ; la géométrie suit sa description.

## Vérifications

81 tests passent, dont cinq nouveaux pour cette vitrine. TypeScript et le build Next.js passent. Le lint ciblé passe. Le lint global conserve sept erreurs préexistantes dans les anciens composants Testimonials, AnimatedSection, Button et LanguageContext.

Dans le navigateur, les rendus ont été inspectés à 360, 390, 768, 1280 et 1440 px : pas de débordement horizontal, carte centrale lisible, cibles de 44 px et aucune image cassée observée. Les six positions, la continuité −300° → −360°, la navigation clavier, la sélection d’une carte voisine et les filtres du catalogue ont été contrôlés. Les liens réseau et diagnostic désignent des sections réelles.

Les outils navigateur disponibles ne proposent ni geste de glissement physique ni émulation du réglage système de mouvement réduit. La logique des gestes et les calculs d’accrochage sont testés automatiquement ; les règles de défilement/zoom et la grille de mouvement réduit sont inspectées dans le code. Ces interactions doivent aussi être essayées sur un appareil tactile réel. Aucun déploiement de production n’a été effectué.
