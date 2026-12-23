---
title: "Philosophers"
order: 7
category: "Concurrence"
summary: "Le dîner des philosophes, ou comment partager des ressources sans blocage."
stack: ["C", "pthreads"]
skills: ["threads", "mutex", "synchronisation", "gestion du temps"]
illustration: "philosophers"
caption: "J'ai appris à synchroniser des threads avec des mutex, pour que deux voisins ne tiennent jamais la même fourchette."
---

Chaque philosophe est un thread et chaque fourchette est protégée par un mutex. La simulation doit éviter les data races et détecter rapidement la mort d'un philosophe.
