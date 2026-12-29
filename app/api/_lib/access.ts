const plain = (v: unknown): string => (typeof v === 'string' ? v.trim().toLowerCase() : '');

/**
 * Who has full access before payments exist (Spec - Subskrypcje i cennik §4): the addresses in FULL_ACCESS_EMAILS,
 * separated by commas, spaces or new lines. The subscription replaces the list. Without the variable nobody has it.
 */
export const hasFullAccess = (email: unknown, list: string | undefined = process.env.FULL_ACCESS_EMAILS): boolean => {
  const own = plain(email);
  return !!own && (list ?? '').split(/[\s,;]+/).some((x) => plain(x) === own);
};
