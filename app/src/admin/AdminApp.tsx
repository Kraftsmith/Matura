import React, { useEffect, useState } from 'react';
import { AdminHeader } from './AdminHeader';
import { MailsPage } from './MailsPage';
import { PaymentsPage } from './PaymentsPage';
import { UsersPage } from './UsersPage';

/**
 * The owner's panel (Spec "Панель администратора"): a frame of its own, in English only, so its texts stand here and not
 * in i18n.ts. It only shows data. App.tsx opens it for the administrator; the server checks again for every request.
 */
const PAGES = [
  { item: undefined, title: 'Users', Page: UsersPage },
  { item: 'payments', title: 'Payments', Page: PaymentsPage },
  { item: 'emails', title: 'E-mails', Page: MailsPage },
];

/** `item`: the page, from the address (routing.ts). */
const AdminApp: React.FC<{ item?: string }> = ({ item }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const page = PAGES.find((p) => p.item === item) ?? PAGES[0];

  // In braces: Chrome gives back a promise, and React would take it for the clean-up.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [page]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  return (
    <div lang="en" className="admin-palette flex min-h-screen flex-col bg-page font-sans text-ink antialiased">
      <AdminHeader menuOpen={menuOpen} onToggleMenu={() => setMenuOpen((o) => !o)} />
      <div className="flex flex-1">
        <nav id="admin-menu" aria-label="Menu" className={`w-full shrink-0 bg-side lg:block lg:w-72 ${menuOpen ? '' : 'hidden'}`}>
          <div className="lg:sticky lg:top-16">
            {PAGES.map((p) => (
              <a
                key={p.title}
                href={p.item ? `#admin/${p.item}` : '#admin'}
                onClick={() => setMenuOpen(false)}
                aria-current={p === page ? 'page' : undefined}
                className={`block border-b border-l-4 border-b-side-line py-3.5 pr-5 pl-4 text-white hover:bg-side-2 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-white ${
                  p === page ? 'border-l-primary bg-side-2 font-semibold' : 'border-l-transparent'
                }`}
              >
                {p.title}
              </a>
            ))}
          </div>
        </nav>
        {/* On a phone the open menu takes the place of the page. */}
        <div className={`min-w-0 flex-1 ${menuOpen ? 'max-lg:hidden' : ''}`}>
          <div className="bg-hero px-4 py-5 lg:px-8 lg:pt-6">
            <h1 className="text-3xl leading-10 lg:text-4xl lg:leading-[48px]">{page.title}</h1>
          </div>
          <main className="grid gap-4 px-4 pt-4 pb-12 lg:gap-6 lg:px-8 lg:pt-8">
            <page.Page />
          </main>
        </div>
      </div>
    </div>
  );
};

export default AdminApp;
