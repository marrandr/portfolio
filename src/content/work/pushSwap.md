---
title: Push Swap
publishDate: 2020-03-04 00:00:00
img: /assets/pushSwap.png
img_alt: Illustration de push swap
description: |
  Un algorithme de tri optimisé utilisant uniquement un ensemble limité d'opérations sur deux piles. Projet réalisé dans le cadre du cursus de l'école 42.


tags:
  - Algorithme avance
  - Bug
  - Solution
---
## 📖 À propos

**push_swap** est un projet algorithmique dont l'objectif est de trier une liste d'entiers en utilisant le moins d'opérations possible.

Contrairement à un tri classique, il est interdit de manipuler directement les valeurs. Le programme ne peut agir que sur deux piles (`A` et `B`) à l'aide d'un ensemble restreint d'instructions.

Ce projet met principalement l'accent sur :

* la conception d'algorithmes efficaces ;
* l'optimisation du nombre d'opérations ;
* la gestion de structures de données ;
* la gestion robuste des erreurs ;
* la complexité algorithmique.

---

## 🎯 Objectifs

* Trier une pile d'entiers dans l'ordre croissant.
* Minimiser le nombre total d'opérations.
* Respecter strictement les règles imposées par le sujet.
* Produire un code propre, modulaire et maintenable.

---

## ⚙️ Fonctionnement

Le programme reçoit une liste d'entiers en arguments :

```bash
./push_swap 2 1 3 6 5 8
```

Il affiche uniquement la suite d'instructions permettant de trier la pile.

Exemple :

```text
pb
sa
pa
ra
```

Ces instructions peuvent ensuite être vérifiées avec le programme **checker**.

---

## 📚 Opérations autorisées

### Swap

| Instruction | Description                             |
| ----------- | --------------------------------------- |
| `sa`        | échange les deux premiers éléments de A |
| `sb`        | échange les deux premiers éléments de B |
| `ss`        | effectue `sa` et `sb` simultanément     |

### Push

| Instruction | Description                           |
| ----------- | ------------------------------------- |
| `pa`        | pousse le premier élément de B vers A |
| `pb`        | pousse le premier élément de A vers B |
