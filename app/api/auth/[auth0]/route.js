import { handleAuth, handleLogin, handleCallback } from "@auth0/nextjs-auth0";
import { prisma } from "@/utils";

const dynamicAuth = (req) => {
  const host = req.headers.get("host");
  if (!host) {
    throw new Error("Host header is missing");
  }

  return `http://${host}`;
};

// Helper function to map subdomain to organization ID dynamically
const frictionlessSubdomainAuth = (req) => {
  const host = req.headers.get("host");
  const subdomain = host.split(".")[0]; // Extract subdomain (e.g., 'windermere' from 'windermere.localhost')

  // Logic to dynamically get the organization ID based on the subdomain
  return getOrganizationIdForSubdomain(subdomain);
};

// Function to dynamically fetch the organization ID based on the subdomain
const getOrganizationIdForSubdomain = async (subdomain) => {
  // Here you can query your database or an external API to map the subdomain to an organization ID.
  // For this example, let's use a mock DB query (replace with real data fetching logic).

  const organization = await prisma.organization.findUnique({
    where: { assignedSubdomain: subdomain }, // Assuming you have a `subdomain` field in your DB
  });

  if (organization) {
    console.log(
      `Organization found for subdomain: ${subdomain}, id = ${organization.auth0Id}`
    );
    return organization.auth0Id;
  } else {
    return "";
  }
};

export const GET = handleAuth({
  async login(req, context) {
    const baseUrl = dynamicAuth(req); // Dynamic Base URL
    const redirectUri = `${baseUrl}/api/auth/callback`;

    const organizationId = await frictionlessSubdomainAuth(req);

    const authorizationParams = {
      redirect_uri: redirectUri, // Dynamic callback URL
    };
    if (organizationId) {
      authorizationParams.organization = organizationId; // Pass organization ID to Auth0
    }
    return handleLogin(req, context, {
      authorizationParams,
    });
  },
  async callback(req, context) {
    const baseUrl = dynamicAuth(req); // Ensure callback is aware of dynamic base URL
    return handleCallback(req, context, {
      redirectUri: `${baseUrl}/api/auth/callback`,
    });
  },
});
