# Club de football : 3 microservices Express + JWT

| Service | Port | Rôle |
| --- | --- | --- |
| auth-service | 3001 | POST /register, POST /login |
| equipe-service | 3002 | CRUD /joueurs et /equipes (écriture : admin) |
| paiement-service | 3003 | Cotisations /paiements |

## Secret

Copier `.env.example` en `.env` et choisir un `JWT_SECRET`.

## Avec Docker

    docker compose up --build    # lance les 3 services
    docker compose down          # les arrête

## Installation (avec internet, une seule fois)

    cd auth-service && npm install
    cd ../equipe-service && npm install
    cd ../paiement-service && npm install

## Lancement (Node.js 18+)

    node start.js     # terminal 1 : les 3 services
    node test.js      # terminal 2 : démonstration

Le token s'envoie dans le header `Authorization: Bearer <token>`.
Les données sont en mémoire : elles repartent à zéro au redémarrage.
