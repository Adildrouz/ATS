# CVBoost API Serverless

API serverless Vercel pour CVBoost - Gestion sécurisée des clés API OpenAI et DeepSeek.

## Déploiement

1. Installer Vercel CLI : `npm i -g vercel`
2. Se connecter : `vercel login`
3. Déployer : `vercel --prod`

## Variables d'environnement

Configurer dans Vercel Dashboard :
- `OPENAI_API_KEY` : Votre clé API OpenAI
- `DEEPSEEK_API_KEY` : Votre clé API DeepSeek (optionnelle)

## Endpoints

- `POST /api/openai` - Appels OpenAI
- `POST /api/deepseek` - Appels DeepSeek

## Sécurité

- Clés API protégées côté serveur
- CORS configuré
- Gestion d'erreurs robuste
- Timeout de 30 secondes
