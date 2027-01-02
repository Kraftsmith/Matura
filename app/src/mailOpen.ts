/**
 * The link of a mail carries the id of that mail (api/_lib/mail.ts), so the page it opens can say that it arrived.
 * Ours instead of Resend's: theirs sends every link, the ones that sign a person in too, through another address.
 * Shared with the site (site/src/pages/potwierdz.astro).
 */
export const takeMailMark = (href: string): { id: string; rest: string } | undefined => {
  const url = new URL(href);
  const id = url.searchParams.get('m');
  if (!id) return undefined;
  url.searchParams.delete('m');
  return { id, rest: `${url.pathname}${url.search}${url.hash}` };
};

/** Nobody waits for it, and it must not fail a page. */
export const tellMailOpened = (id: string): void => {
  void fetch('/api/me?resource=mail-open', { method: 'POST', keepalive: true, headers: { 'content-type': 'application/json' }, body: JSON.stringify({ id }) }).catch(() => undefined);
};
