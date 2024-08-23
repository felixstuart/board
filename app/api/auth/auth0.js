// auth0.js
import { initAuth0 } from '@auth0/nextjs-auth0';

export default function getAuth0(baseUrl) {
  return initAuth0({
    clientId: process.env.AUTH0_CLIENT_ID,
    clientSecret: process.env.AUTH0_CLIENT_SECRET,
    scope: 'openid profile',
    domain: process.env.AUTH0_ISSUER_BASE_URL,
    redirectUri: `${baseUrl}/api/auth/callback`,
    postLogoutRedirectUri: baseUrl,
    session: {
      cookieSecret: process.env.AUTH0_SECRET,
      cookieLifetime: 7200,
      storeIdToken: false,
      storeAccessToken: false,
      storeRefreshToken: false,
      cookieDomain: '.localhost', // Set the cookie domain to include all subdomains
    },
    oidcClient: {
      httpTimeout: 2500,
      clockTolerance: 10000,
    },
  });
}