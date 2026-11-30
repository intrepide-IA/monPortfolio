---
title: "Concevoir un parcours de paiement Mobile Money qui rassure"
slug: concevoir-parcours-paiement-mobile-money-qui-rassure
date: "2026-11-30"
excerpt: "Échéancier, rappels, reçus, contrat numérique : ce que la conception de GVMLease m'a appris sur les parcours de paiement récurrent en Mobile Money."
coverImage: "/content/blog/images/concevoir-parcours-paiement-mobile-money-qui-rassure-cover.jpg"
lang: "fr"
published: true
---

## Le contexte

GVMLease permet à des conducteurs d'acquérir une moto électrique Spiro à crédit, puis de la rembourser par petites échéances, souvent quotidiennes. J'ai conçu l'application mobile, le site web et l'administration.

Sur le papier, le besoin paraît simple : payer une somme régulière. En réalité, un paiement récurrent touche à quelque chose de sensible. Le conducteur travaille avec sa moto, il paie avec ce qu'il a gagné dans la journée, et il a besoin de savoir à tout moment où il en est.

Voici les principes qui ont guidé la conception.

## 1. Montrer la prochaine action avant tout le reste

L'écran d'accueil répond à une seule question : **combien dois-je payer aujourd'hui, et avant quand ?** Le montant du jour est mis en avant avec un bouton « Payer maintenant » directement dessous.

Le reste (moto, documents, stations de recharge) vient ensuite, sous forme d'accès rapides. Quand un utilisateur ouvre l'application plusieurs fois par semaine pour la même tâche, il ne doit pas avoir à la chercher.

## 2. Rendre l'échéancier lisible, pas seulement exact

Un échéancier est un tableau de dates et de montants. Pour un conducteur, la vraie information est ailleurs : **ce qui est réglé, ce qui reste, et s'il est en retard.**

J'ai donc séparé deux niveaux :

- une vue synthétique avec le montant réglé, le restant dû et une barre de progression du contrat ;
- le détail des échéances, consultable quand on en a besoin.

La règle métier (par exemple, pas d'échéance le dimanche selon le package) est appliquée automatiquement. L'utilisateur n'a pas à la comprendre pour que le calendrier soit juste.

## 3. Confirmer chaque paiement, tout de suite

Avec le Mobile Money, il y a toujours un moment de doute entre la validation sur le téléphone et la confirmation. Le parcours doit le réduire au maximum :

1. choisir l'échéance ;
2. confirmer le montant et l'opérateur (MTN MoMo, Moov Money, Celtiis Cash) ;
3. valider sur le téléphone ;
4. recevoir un reçu et voir la situation mise à jour.

Le reçu n'est pas un détail. C'est la preuve que le conducteur peut montrer en cas de litige, et c'est ce qui construit la confiance dans l'application.

## 4. Prévenir plutôt que relancer

Les notifications ont un rôle précis : rappeler une échéance qui approche, confirmer un paiement, signaler qu'un contrat est validé. Une notification utile évite un retard. Une notification inutile apprend à l'utilisateur à les ignorer toutes.

## 5. Mettre le contrat dans l'application

Le contrat suit un circuit clair : généré par l'administration, téléchargé par le client, signé, puis renvoyé avec les pièces justificatives. L'administration vérifie chaque document et peut demander une nouvelle version.

Chaque étape a un statut visible des deux côtés. Le conducteur sait ce qu'on attend de lui, et le gestionnaire sait où chaque dossier est bloqué.

## Côté administration

Un bon parcours client ne tient que si l'administration suit. J'ai conçu un back-office qui permet de paramétrer les packages (montant, périodicité, durée), de gérer les contrats et les motos, et d'agir en cas d'impayé, jusqu'au blocage de la moto si la règle le prévoit.

## Ce que je retiens

Un parcours de paiement récurrent se juge sur la confiance qu'il installe :

- une action principale évidente ;
- une situation financière compréhensible en un coup d'œil ;
- une preuve après chaque paiement ;
- des rappels au bon moment.

Si vous travaillez sur un produit de paiement, de crédit ou d'abonnement, ce sont ces quatre points que je regarde en premier. Vous pouvez [voir le projet dans mon portfolio](/#projet) ou [me contacter](/#contact) pour en parler.
