---
title: ft_irc
publishDate: 2026-05-01
img: /assets/ft_irc.png
img_alt: Ilustration du projet developpement c systeme appelle ft_irc 
description: |
  ft_irc est une implémentation de serveur IRC (Internet Relay Chat) en C++98, réalisée dans le cadre du cursus de l'école 42. L'objectif du projet est de développer un serveur IRC fonctionnel en partant de zéro, en respectant le protocole défini par la RFC 1459, tout en acquérant une compréhension approfondie des concepts de programmation réseau tels que la gestion des sockets, les entrées/sorties non bloquantes et le multiplexage.

  Le serveur gère plusieurs connexions clients simultanées à l'aide d'un thread unique et sans création de processus fils (fork), en s'appuyant exclusivement sur `poll()` pour le multiplexage des entrées/sorties. Les clients peuvent s'authentifier, définir un pseudonyme et un nom d'utilisateur, rejoindre des salons, échanger des messages privés et interagir avec les opérateurs de salon via un ensemble de commandes IRC standard.
tags:
  - CPP 98
  - SYSTEM
---