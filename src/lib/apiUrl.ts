const configured = import.meta.env.VITE_API_URL?.trim().replace(/\/$/, '') ?? ''

// En production, une API en HTTP passe par le relais /api de vercel.json :
// le navigateur bloquerait sinon les appels depuis une page HTTPS.
export const API_URL =
  import.meta.env.PROD && configured.startsWith('http://') ? '/api' : configured
