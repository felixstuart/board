import { handleAuth, handleLogin, handleCallback } from '@auth0/nextjs-auth0';

const dynamicAuth = (req) => {
  const host = req.headers.get('host');
  if (!host) {
    throw new Error('Host header is missing');
  }

  return `http://${host}`;
};

export const GET = handleAuth({
  async login(req, context) {
    const baseUrl = dynamicAuth(req); // Dynamic Base URL
    const redirectUri = `${baseUrl}/api/auth/callback`;

    return handleLogin(req, context, {
      authorizationParams: {
        redirect_uri: redirectUri,
      },
    });
  },
  async callback(req, context) {
    const baseUrl = dynamicAuth(req); // Ensure callback is aware of dynamic base URL
    return handleCallback(req, context, {
      redirectUri: `${baseUrl}/api/auth/callback`,
    });
  },
});
