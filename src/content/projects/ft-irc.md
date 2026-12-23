---
title: "ft_irc"
order: 3
category: "Réseau"
summary: "Un serveur IRC capable de gérer plusieurs clients simultanément."
stack: ["C++98", "sockets TCP", "poll (ou équivalent)"]
skills: ["programmation réseau", "protocole IRC", "orienté objet"]
illustration: "ft-irc"
caption: "J'ai appris à faire dialoguer plusieurs clients avec un seul serveur, sans qu'une connexion bloque les autres."
---

Sockets non bloquantes et multiplexage des entrées/sorties, authentification, canaux, messages privés et commandes d'opérateur (KICK, INVITE, TOPIC, MODE).
