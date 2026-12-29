# Ivoire Motors

Site professionnel de présentation et de vente de véhicules. Aucun paiement en ligne : la prise de contact se fait par téléphone, WhatsApp ou formulaire.

## Démarrage

```bash
npm install
npm run dev
```

Le site fonctionne immédiatement avec des données de démonstration locales.

## Administration

Sans Supabase, l’espace admin est disponible en mode démonstration :

- URL : `/admin/login`
- E-mail : `admin@ivoiremotors.ci`
- Mot de passe : `IvoireMotors2026!`

## Connexion Supabase

1. Créez un projet Supabase.
2. Exécutez `supabase/schema.sql` dans l’éditeur SQL.
3. Créez un utilisateur dans Authentication.
4. Ajoutez-le dans `admin_users` :

```sql
insert into public.admin_users (user_id, email, full_name)
values ('UUID_UTILISATEUR', 'admin@ivoiremotors.ci', 'Administrateur');
```

5. Copiez `.env.example` vers `.env` et renseignez `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY`.

Les visiteurs peuvent consulter le catalogue sans compte. Seuls les administrateurs autorisés gèrent les véhicules et les demandes.
