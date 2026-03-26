// Basic profanity word list for moderation flagging.
// Words are matched case-insensitively against post content.
export const PROFANITY_LIST = new Set([
  "fuck", "shit", "ass", "bitch", "bastard", "damn", "crap",
  "piss", "cock", "dick", "pussy", "cunt", "whore", "slut",
  "nigger", "nigga", "faggot", "fag", "retard", "kike", "spic",
  "chink", "wetback", "dyke", "tranny",
]);

export function containsProfanity(text: string): boolean {
  const words = text.toLowerCase().split(/\W+/);
  return words.some((word) => PROFANITY_LIST.has(word));
}
