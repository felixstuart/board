// Signed session token for demo mode. Uses Web Crypto only, so it runs in
// both the Edge runtime (middleware) and Node (pages, actions, routes).

export const DEMO_COOKIE = "board_demo";
export const DEMO_SESSION_SECONDS = 60 * 60 * 24; // sandboxes live for a day

export type DemoClaims = {
  sub: string; // Profile.cognitoId of the persona being viewed as
  org_id: string; // Organization.auth0Id of the visitor's sandbox
  name: string;
  nickname: string;
  email: string;
  exp: number; // unix seconds
};

const encoder = new TextEncoder();

function demoSecret(): string {
  const secret = process.env.DEMO_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error("DEMO_SECRET must be set (32+ characters) when DEMO_MODE=true");
  }
  return secret;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  bytes.forEach((b) => (binary += String.fromCharCode(b)));
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(value: string): Uint8Array {
  const base64 = value.replace(/-/g, "+").replace(/_/g, "/");
  const binary = atob(base64 + "=".repeat((4 - (base64.length % 4)) % 4));
  return Uint8Array.from(binary, (c) => c.charCodeAt(0));
}

async function hmacKey(): Promise<CryptoKey> {
  return crypto.subtle.importKey(
    "raw",
    encoder.encode(demoSecret()),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign", "verify"]
  );
}

export async function signDemoToken(claims: Omit<DemoClaims, "exp">): Promise<string> {
  const payload: DemoClaims = {
    ...claims,
    exp: Math.floor(Date.now() / 1000) + DEMO_SESSION_SECONDS,
  };
  const body = toBase64Url(encoder.encode(JSON.stringify(payload)));
  const signature = await crypto.subtle.sign("HMAC", await hmacKey(), encoder.encode(body));
  return `${body}.${toBase64Url(new Uint8Array(signature))}`;
}

export async function verifyDemoToken(token: string | undefined): Promise<DemoClaims | null> {
  if (!token) return null;
  const [body, signature] = token.split(".");
  if (!body || !signature) return null;
  try {
    const valid = await crypto.subtle.verify(
      "HMAC",
      await hmacKey(),
      fromBase64Url(signature),
      encoder.encode(body)
    );
    if (!valid) return null;
    const claims = JSON.parse(new TextDecoder().decode(fromBase64Url(body))) as DemoClaims;
    if (typeof claims.exp !== "number" || claims.exp < Date.now() / 1000) return null;
    return claims;
  } catch {
    return null;
  }
}
