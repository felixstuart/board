// auth0.js
import { initAuth0 } from "@auth0/nextjs-auth0";

const getAuth0 = (baseUrl) => {
  return initAuth0({
    clientId: process.env.AUTH0_CLIENT_ID,
    clientSecret: process.env.AUTH0_CLIENT_SECRET,
    scope: "openid profile",
    domain: process.env.AUTH0_ISSUER_BASE_URL,
    redirectUri: `${baseUrl}/api/auth/callback`,
    postLogoutRedirectUri: baseUrl,
    session: {
      cookieSecret: process.env.AUTH0_SECRET,
      cookieLifetime: 7200, // 2 hours
      storeIdToken: false,
      storeAccessToken: false,
      storeRefreshToken: false,
      cookieDomain: `.${process.env.NEXT_PUBLIC_ROOT_DOMAIN}` || "localhost", // Cookie domain for subdomains
      cookie: {
        secure: process.env.NODE_ENV === "production",
      }
    },
    oidcClient: {
      httpTimeout: 2500,
      clockTolerance: 10000,
    },
  });
};

export default getAuth0;
