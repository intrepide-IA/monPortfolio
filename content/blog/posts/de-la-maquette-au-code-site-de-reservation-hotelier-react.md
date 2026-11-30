---
title: "De la maquette au code : intégrer un site de réservation hôtelière en React"
slug: de-la-maquette-au-code-site-de-reservation-hotelier-react
date: "2026-11-30"
excerpt: "Site public, réservation, administration, bilingue et multi-devises : retour d'expérience sur l'intégration frontend de Résidence Jodikca."
coverImage: "/content/blog/images/de-la-maquette-au-code-site-de-reservation-hotelier-react-cover.jpg"
lang: "fr"
published: true
---

## Le projet

Résidence Jodikca est une résidence hôtelière à Cadjehoun, à Cotonou. Le site présente la résidence et permet de réserver et de payer en ligne. Une administration gère l'ensemble de l'établissement.

J'ai été développeur frontend sur le projet : intégration des vues du site public et de l'administration, jusqu'à la responsivité. La stack : **React, Vite et i18next.**

Voici ce qui a compté pour passer des maquettes à une interface fiable.

## 1. Découper avant d'écrire

Avant la première ligne de code, j'ai listé les éléments qui reviennent sur plusieurs écrans : boutons, champs de date, cartes de chambre, badges de statut, en-têtes de section. Chacun est devenu un composant.

Ce travail paraît lent au début. Il évite ensuite de corriger la même marge sur quinze pages, et il garde le site public et l'administration cohérents.

## 2. Le formulaire de recherche, cœur du site

Sur un site de réservation, tout part du formulaire « Arrivée / Départ ». Les points d'attention :

- **la validation** : la date de départ ne peut pas précéder l'arrivée, et les dates passées sont exclues ;
- **les états** : chargement pendant la recherche, résultat vide clairement expliqué, erreur réseau lisible ;
- **le mobile** : sur petit écran, les champs passent les uns sous les autres et le bouton reste accessible au pouce.

Un formulaire qui échoue en silence fait perdre une réservation. Chaque cas doit avoir un message.

## 3. Bilingue dès le départ

Le site est en français et en anglais. Avec i18next, tous les textes passent par des clés de traduction dès le premier composant. Ajouter une langue à la fin d'un projet coûte beaucoup plus cher que de la prévoir au début.

Deux pièges classiques :

- les textes plus longs en anglais ou en français qui cassent une mise en page pensée pour l'autre langue ;
- les dates et les montants, qui ne s'écrivent pas pareil selon la langue.

## 4. Afficher plusieurs devises

Les visiteurs peuvent choisir la devise d'affichage (XOF, EUR, USD, CAD). Côté interface, la règle est simple : la devise choisie s'applique partout, et le format des montants suit la langue. Côté métier, le montant de référence et le paiement restent gérés par le serveur, jamais par le navigateur.

## 5. L'administration mérite autant de soin

On a tendance à soigner le site public et à négliger le back-office. Pourtant, c'est l'outil que l'équipe de la résidence utilise tous les jours. Tableaux lisibles, filtres, statuts de réservation explicites, confirmations avant les actions importantes : ce sont des détails qui font gagner du temps à chaque utilisation.

## 6. Tester sur de vrais écrans

La responsivité ne se vérifie pas seulement en réduisant la fenêtre du navigateur. J'ai contrôlé les pages clés sur téléphone, tablette et desktop, avec une attention particulière aux images (formats et dimensions adaptés) qui pèsent lourd sur un site hôtelier.

## Ce que je retiens

Intégrer une maquette, ce n'est pas la recopier pixel par pixel. C'est la transformer en système : composants réutilisables, états prévus, langues et devises intégrées, et une administration aussi soignée que la vitrine.

Le site est en ligne sur [residencejodikca.com](https://residencejodikca.com/). Le projet est détaillé dans [mon portfolio développeur](/developer).
