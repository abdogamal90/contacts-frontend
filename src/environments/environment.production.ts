/**
 * Production: same-origin `/api` and `/socket.io` are proxied to the EC2 backend by the hosting platform.
 * If you deploy this app on Vercel, add rewrites for those paths in `vercel.json`.
 * EC2 `FRONTEND_ORIGINS` must include your deployed site URL (for example https://….vercel.app).
 */
export const environment = {
  production: true,
  apiBaseUrl: '',
};
