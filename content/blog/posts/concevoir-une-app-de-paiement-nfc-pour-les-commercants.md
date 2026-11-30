---
title: "Concevoir une app de paiement NFC pour les commerçants de proximité"
slug: concevoir-une-app-de-paiement-nfc-pour-les-commercants
date: "2026-11-30"
excerpt: "Rendu de monnaie, contestations, aisance numérique variable : comment j'ai abordé la conception de l'application mobile AfroQash."
coverImage: "/content/blog/images/concevoir-une-app-de-paiement-nfc-pour-les-commercants-cover.jpg"
lang: "fr"
published: true
---

## Le point de départ : le comptoir

AfroQash est une application de paiement sans contact par NFC, de téléphone à téléphone. J'ai conçu seul l'application mobile.

Avant les écrans, il y a le terrain : la boutique, le maquis, l'étal du marché. Les irritants y sont très concrets :

- le rendu de monnaie qui ralentit ou fait annuler une vente ;
- les erreurs de caisse aux heures de pointe ;
- le risque de transporter des espèces ;
- les contestations du type « j'ai payé » / « je n'ai rien reçu » ;
- des applications trop complexes pour une partie des commerçants.

Chaque décision de design devait répondre à au moins un de ces problèmes.

## Un accueil construit autour de quatre gestes

L'écran d'accueil affiche le solde disponible, puis quatre actions : **Payer, Encaisser, Recharger, Retirer.** Ce sont les quatre choses que l'on fait réellement avec un portefeuille au quotidien.

J'ai volontairement évité les menus imbriqués. Un commerçant qui encaisse un client pendant qu'un autre attend n'a pas le temps de chercher un bouton. Le bouton central de la barre de navigation est réservé au paiement, l'action la plus fréquente.

## Le paiement NFC en trois temps

Le geste technique (approcher deux téléphones) doit rester simple à comprendre :

1. **Choisir** : l'application détecte les téléphones proches et affiche les payeurs possibles sous forme d'avatars.
2. **Confirmer** : un code PIN valide le paiement.
3. **Prouver** : le paiement apparaît immédiatement dans l'activité des deux personnes.

Le troisième temps est celui qui règle les contestations. Si la transaction est visible des deux côtés, au même moment, il n'y a plus de débat au comptoir.

## Un historique qu'on peut vraiment utiliser

L'écran d'activité propose une recherche et des filtres simples : tout, entrées, sorties, en attente. Les montants entrants et sortants sont distingués par la couleur et le signe, pas seulement par la couleur, pour rester lisibles par tous.

## Concevoir pour tous les niveaux d'aisance numérique

Quelques règles que j'ai appliquées partout :

- **des libellés courts et concrets** : « Payer », pas « Initier une transaction » ;
- **un seul objectif par écran** ;
- **des montants très lisibles**, en FCFA, avec séparateurs de milliers ;
- **des confirmations explicites** après chaque action d'argent ;
- **des zones tactiles généreuses**, pensées pour un usage debout et rapide.

Ce ne sont pas des choix « pour débutants ». Une interface simple est plus rapide pour tout le monde, y compris pour les utilisateurs à l'aise.

## Sécurité visible, sans friction inutile

Une application de paiement doit rassurer. Le code PIN intervient au moment où il a du sens : avant de sortir de l'argent. Le reste de la navigation reste fluide. Trop de vérifications donnent l'impression d'un produit compliqué ; pas assez donnent l'impression d'un produit fragile.

## Ce que je retiens

Concevoir une fintech pour le commerce de proximité, c'est concevoir pour le comptoir : vite, clair, et avec une preuve à chaque transaction. Le design ne remplace pas la technologie NFC, mais c'est lui qui décide si les commerçants l'adoptent.

Vous trouverez le projet dans [mon portfolio](/#projet). Si vous concevez un produit de paiement, [parlons-en](/#contact).
