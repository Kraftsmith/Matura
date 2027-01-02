import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ChevronDown, LogOut, Menu, X } from 'lucide-react';
import { Avatar } from '../components/GrammarStatusChip';
import { Logo } from '../components/Logo';
import { useProgress } from '../useProgress';
import { useUser } from '../useUser';

const item = 'flex w-full cursor-pointer items-center gap-3 px-4 py-2.5 text-left text-base leading-6 text-ink hover:bg-hero focus-visible:bg-hero focus-visible:outline-none';
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';

export const AdminHeader: React.FC<{ menuOpen: boolean; onToggleMenu: () => void }> = ({ menuOpen, onToggleMenu }) => {
  const { user, signOut } = useUser();
  const { flush } = useProgress();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const leave = async () => {
    setOpen(false);
    if ((await flush()) || window.confirm('Some of your work was not saved. Sign out anyway?')) await signOut();
  };

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center justify-between bg-surface px-4 shadow-card lg:px-8">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onToggleMenu}
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="admin-menu"
          className={`-ml-2.5 grid h-11 w-11 cursor-pointer place-items-center rounded-lg hover:bg-hero lg:hidden ${focus}`}
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <a href="#admin" aria-label="Admin panel" className={`rounded-sm ${focus}`}>
          <Logo className="h-[26px] w-[127px] sm:h-[33.3px] sm:w-[162px]" />
        </a>
      </div>
      <div className="relative" ref={box}>
        <button
          ref={button}
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-label={`User menu: ${user.name}`}
          className={`flex h-11 cursor-pointer items-center gap-2 rounded-lg px-1 hover:bg-hero ${focus}`}
        >
          <Avatar initials={user.initials} size="sm" />
          <span className="hidden max-w-60 truncate text-sm leading-5 font-semibold sm:inline">{user.name}</span>
          <ChevronDown className="h-4 w-4 text-ink-2" />
        </button>
        {open && (
          <div role="menu" className="absolute top-full right-0 z-50 mt-2 w-64 overflow-hidden rounded-lg border border-line bg-surface py-1">
            <a href="#dashboard" role="menuitem" className={item}>
              <ArrowLeft className="h-5 w-5 text-ink-2" />
              Back to the app
            </a>
            <button type="button" role="menuitem" onClick={() => void leave()} className={item}>
              <LogOut className="h-5 w-5 text-ink-2" />
              Sign out
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
