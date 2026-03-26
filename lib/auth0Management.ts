const domain = process.env.AUTH0_ISSUER_BASE_URL!.replace(/\/$/, "");

async function getManagementToken(): Promise<string> {
  const res = await fetch(`${domain}/oauth/token`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      grant_type: "client_credentials",
      client_id: process.env.AUTH0_MGMT_CLIENT_ID,
      client_secret: process.env.AUTH0_MGMT_CLIENT_SECRET,
      audience: `${domain}/api/v2/`,
    }),
  });
  if (!res.ok) throw new Error(`Failed to get management token: ${await res.text()}`);
  const { access_token } = await res.json();
  return access_token;
}

export async function createAuth0Organization(
  name: string,
  displayName: string
): Promise<{ id: string; name: string }> {
  const token = await getManagementToken();
  const res = await fetch(`${domain}/api/v2/organizations`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name, display_name: displayName }),
  });
  if (!res.ok) throw new Error(`Failed to create Auth0 org: ${await res.text()}`);
  const org = await res.json();
  return { id: org.id, name: org.name };
}

export async function enableConnectionsForOrg(
  auth0OrgId: string,
  connectionNames: string[]
): Promise<void> {
  const token = await getManagementToken();

  // Fetch all connections so we can look up IDs by name
  const connectionsRes = await fetch(`${domain}/api/v2/connections?per_page=100`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!connectionsRes.ok)
    throw new Error(`Failed to list connections: ${await connectionsRes.text()}`);
  const connections: { id: string; name: string }[] = await connectionsRes.json();

  for (const name of connectionNames) {
    const conn = connections.find((c) => c.name === name);
    if (!conn) {
      console.warn(`Connection "${name}" not found, skipping`);
      continue;
    }
    const res = await fetch(
      `${domain}/api/v2/organizations/${auth0OrgId}/enabled_connections`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          connection_id: conn.id,
          assign_membership_on_login: true,
        }),
      }
    );
    if (!res.ok)
      throw new Error(
        `Failed to enable connection "${name}": ${await res.text()}`
      );
  }
}
