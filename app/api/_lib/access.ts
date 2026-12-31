const onList = (email: unknown, list: string | undefined): boolean => {
  const own = plain(email);
  return !!own && (list ?? '').split(/[\s,;]+/).some((x) => plain(x) === own);
};

const plain = (v: unknown): string => (typeof v === 'string' ? v.trim().toLowerCase() : '');

/**
 * Who has full access before payments exist (Spec - Subskrypcje i cennik §4): the addresses in FULL_ACCESS_EMAILS,
 * separated by commas, spaces or new lines. The subscription replaces the list. Without the variable nobody has it.
 */
export const hasFullAccess = (email: unknown, list: string | undefined = process.env.FULL_ACCESS_EMAILS): boolean => onList(email, list);

/**
 * Who opens the admin panel (Spec "Панель администратора", AD-3.0): the addresses in ADMIN_EMAILS, written the same way.
 * Only a confirmed address counts, or anybody could register with the owner's. Without the variable there is no administrator.
 */
export const isAdmin = (user: { email?: unknown; email_verified_at?: unknown } | undefined, list: string | undefined = process.env.ADMIN_EMAILS): boolean =>
  !!user?.email_verified_at && onList(user.email, list);
