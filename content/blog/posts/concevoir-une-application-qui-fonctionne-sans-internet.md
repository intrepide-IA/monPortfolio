---
title: "Concevoir une application qui fonctionne sans internet : les leçons d'Onílé"
slug: concevoir-une-application-qui-fonctionne-sans-internet
date: "2026-11-30"
excerpt: "Pourquoi j'ai construit Onílé, mon application de gestion locative en React Native, pour fonctionner hors ligne, et ce que ça change dans la conception."
coverImage: "/content/blog/images/concevoir-une-application-qui-fonctionne-sans-internet-cover.jpg"
lang: "fr"
published: true
---

## Un besoin personnel

Je gère une maison en location à Cotonou. Pendant longtemps, tout tenait dans un cahier : qui a payé, qui est en retard, combien d'électricité il reste dans chaque chambre. Le cahier a ses limites. Les avances de plusieurs mois, les paiements partiels, les cautions et les compteurs prépayés finissent par rendre les comptes difficiles à tenir.

J'ai donc créé **Onílé**, une application de gestion locative développée en **React Native**. Je l'utilise au quotidien, et elle est aujourd'hui gratuite pour tous les propriétaires.

Une décision a structuré tout le reste : l'application doit fonctionner **sans internet**.

## Pourquoi le hors ligne d'abord

La connexion n'est pas toujours disponible, ni toujours stable, et les données mobiles ont un coût. Un propriétaire qui encaisse un loyer devant la porte d'une chambre doit pouvoir l'enregistrer immédiatement, réseau ou pas.

Concevoir hors ligne d'abord, c'est partir d'un principe simple : **le téléphone est la source de vérité.** Toutes les données vivent sur l'appareil, protégées par un code PIN et sauvegardées.

## Ce que ça change dans le code

- **Pas d'écran bloqué en attente du réseau.** Chaque action s'enregistre localement et l'interface se met à jour tout de suite.
- **Des calculs faits sur l'appareil.** Échéances mensuelles, répartition d'une avance sur les bons mois, « payé jusqu'à », index de coupure du compteur : tout est calculé localement.
- **Des données protégées.** Le code PIN et le chiffrement des données sont indispensables quand le téléphone contient des informations sur des locataires.

## Ce que ça change dans le design

Le hors ligne n'est pas qu'un sujet technique. Il change l'interface :

- **aucun état de chargement inutile** : l'utilisateur ne doit jamais se demander si son action a été prise en compte ;
- **des confirmations immédiates** après chaque encaissement ;
- **une organisation par chambre** : toucher une chambre affiche le locataire, ce qu'il reste à payer, jusqu'à quand il est en règle et l'électricité, au même endroit.

## WhatsApp comme canal naturel

Mes locataires utilisent WhatsApp, pas l'e-mail. Onílé envoie donc les reçus, factures, contrats et avis d'électricité directement sur WhatsApp, avec un message déjà rédigé que l'on peut relire et modifier. L'application s'adapte aux habitudes existantes au lieu d'en imposer de nouvelles.

## Coller à la réalité locale

Une application de gestion locative générique ne connaît pas les règles d'ici : trois mois de caution, premier loyer le mois suivant l'entrée, compteur prépayé, voisin à qui l'on revend du courant. Onílé les intègre directement. C'est ce qui fait la différence entre un outil qu'on installe et un outil qu'on garde.

## Ce que je retiens

Construire d'abord pour son propre usage oblige à être honnête : si l'outil fait perdre du temps, on le sent tout de suite. Le hors ligne d'abord, l'organisation par chambre et WhatsApp comme canal sont venus de l'usage réel, pas d'une liste de fonctionnalités.

Vous pouvez découvrir l'application sur [onileapp.vercel.app](https://onileapp.vercel.app/).
