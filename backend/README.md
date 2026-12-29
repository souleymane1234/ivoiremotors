# API Ivoire Motors

Mini backend NestJS + Prisma + MySQL.

## Démarrage

```bash
cp .env.example .env
npx prisma migrate dev --name init
npx prisma db seed
npm run start:dev
```

L’API écoute sur `http://localhost:3000`.

Compte admin de démonstration : `admin@ivoiremotors.ci` / `IvoireMotors2026!`
