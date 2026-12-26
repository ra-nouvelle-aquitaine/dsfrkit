---
titre: Seuls les composants importés pèsent dans votre application
type: ameliore
version: 1.8.0
---

Importer `Button` seul ajoute environ 12 ko compressés, contre 333 auparavant ; dix composants, environ 55 ko. Il n’y a rien à régler : votre outil de build écarte ce que vous n’utilisez pas.
