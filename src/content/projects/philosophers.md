---
title: "Philosophers"
order: 4
category: "Concurrence"
summary: "Le dîner des philosophes, ou comment partager des ressources sans blocage."
stack: ["C", "pthreads"]
skills: ["threads", "mutex", "synchronisation", "gestion du temps"]
---

Chaque philosophe est un thread et chaque fourchette est protégée par un mutex. La simulation doit éviter les data races et détecter rapidement la mort d'un philosophe.
