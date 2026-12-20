# Lab 10 – DevOps: Budowanie, Dostarczanie i Wdrażanie Aplikacji

Repozytorium realizuje kompletny proces CI/CD dla różnych typów aplikacji:
- **Monolith (`monolith/`)** – aplikacja webowo-API w Node.js z konteneryzacją Docker.
- **Microservices (`microservices/`)** – architektura mikroserwisowa (`api-gateway`, `users-service`, `orders-service`) uruchamiana przez Docker Compose.
- **Web App (`web-app/`)** – statyczna aplikacja webowa z procesem budowania paczki `dist/`.

## Struktura gałęzi (obsługa wielu typów aplikacji w CI/CD)
- `main` – pełny pipeline (build, test, delivery do GHCR & Artifacts, auto-deploy na `test`, manual-deploy na `production`).
- `feature/monolith` – dedykowany pipeline dla aplikacji monolitycznej.
- `feature/microservices` – dedykowany pipeline dla mikroserwisów.
- `feature/web` – dedykowany pipeline dla aplikacji webowej.

## Powiadomienia
Status każdego uruchomienia pipeline'u jest wysyłany na kanał `https://ntfy.sh/lab10_devops`.
