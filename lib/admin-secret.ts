import { timingSafeEqual } from "crypto";

/** True only for an exact match with ADMIN_SECRET (which must be configured). */
export function isValidAdminSecret(candidate: string | null): boolean {
  const expected = process.env.ADMIN_SECRET;
  if (!expected || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}
