'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { useTheme, useUI } from '../../contexts';
import { BRAND_THEMES } from '../../constants';
import { HEADER_NAV_GROUPS, OPEN_APP_URL } from '../../data/navigation';
import { Link, useRouter } from '../../router';
import { Button } from '../ui';
import { Wordmark } from '../Wordmark';

export function Navbar() {
  const { activeThemeKey, theme } = useTheme();
  const { openPilotModal } = useUI();
  const { pathname } = useRouter();

  const [openDropdownState, setOpenDropdownState] = useState<{ id: string; path: string } | null>(null);
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<Record<string, boolean>>({
    product: true,
    solutions: true,
    resources: false,
    company: false,
  });

  const openDropdown =
    openDropdownState && openDropdownState.path === pathname ? openDropdownState.id : null;
  const mobileOpen = mobileOpenPath === pathname;

  const setOpenDropdown = (id: string | null) => {
    setOpenDropdownState(id ? { id, path: pathname } : null);
  };

  const setMobileOpen = (open: boolean) => {
    setMobileOpenPath(open ? pathname : null);
  };

  const navRef = useRef<HTMLElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastPointerTypeRef = useRef<string>('mouse');

  const clearCloseTimer = () => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  };

  const openMenu = (id: string) => {
    clearCloseTimer();
    setOpenDropdown(id);
  };

  const closeMenuNow = () => {
    clearCloseTimer();
    setOpenDropdownState(null);
  };

  const scheduleCloseMenu = () => {
    clearCloseTimer();
    closeTimerRef.current = setTimeout(() => {
      setOpenDropdownState(null);
      closeTimerRef.current = null;
    }, 120);
  };

  // Close dropdown on click outside or Escape
  useEffect(() => {
    const handlePointerDown = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        clearCloseTimer();
        setOpenDropdownState(null);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearCloseTimer();
        setOpenDropdownState(null);
        setMobileOpenPath(null);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const toggleMobileSection = (id: string) => {
    setMobileExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <header ref={navRef} className="sticky top-4 z-40 px-3 sm:px-6">
      <div className="max-w-7xl mx-auto rounded-full border border-slate-200/90 bg-white/85 backdrop-blur-md shadow-[0_8px_30px_rgb(15,23,42,0.06)] px-2.5 sm:px-5 lg:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-2 transition-all">
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-1.5 rounded-full text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <Link to="/" aria-label="SchoolChakra" className="flex items-center gap-2 group shrink-0">
            <img
              src="/App_logo_light.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
              decoding="async"
              className="w-7 h-7 object-contain shrink-0 transition-transform group-hover:scale-105"
            />
            <span className="hidden md:inline-flex items-center">
              <Wordmark className="text-[13px] lg:text-sm leading-none" />
            </span>
          </Link>
        </div>

        {/* Desktop Grouped Navigation */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium text-slate-600">
          {HEADER_NAV_GROUPS.map((group) => {
            if (group.to && !group.items) {
              const active = pathname === group.to;
              return (
                <Link
                  key={group.id}
                  to={group.to}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== 'touch') closeMenuNow();
                  }}
                  className={`px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap ${
                    active
                      ? 'text-slate-900 font-semibold bg-slate-100/90'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  {group.label}
                </Link>
              );
            }

            const isOpen = openDropdown === group.id;
            const hasActiveChild = group.items?.some((item) => {
              const basePath = item.to.split('#')[0] || '/';
              return (
                basePath === pathname ||
                (basePath !== '/' && pathname.startsWith(`${basePath}/`))
              );
            });

            return (
              <div
                key={group.id}
                className="relative"
                onPointerEnter={(e) => {
                  if (e.pointerType !== 'touch') openMenu(group.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType !== 'touch') scheduleCloseMenu();
                }}
              >
                <button
                  type="button"
                  onPointerDown={(e) => {
                    lastPointerTypeRef.current = e.pointerType;
                  }}
                  onClick={(e) => {
                    if (!isOpen) {
                      openMenu(group.id);
                    } else if (e.detail === 0 || lastPointerTypeRef.current === 'touch') {
                      closeMenuNow();
                    }
                  }}
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full transition-all duration-200 whitespace-nowrap cursor-pointer ${
                    hasActiveChild ? 'font-semibold' : ''
                  } ${
                    isOpen || hasActiveChild
                      ? 'text-slate-900 bg-slate-100/90'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-slate-700' : ''
                    }`}
                  />
                </button>

                {isOpen && group.items && (
                  <div className="absolute left-0 top-full pt-3 z-50">
                    <div
                      role="menu"
                      className="w-72 rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.14)] p-2 animate-dropdownIn"
                    >
                      {group.items.map((item) => {
                        const basePath = item.to.split('#')[0] || '/';
                        const itemActive =
                          !item.to.includes('#') &&
                          (basePath === pathname ||
                            (basePath !== '/' && pathname.startsWith(`${basePath}/`)));
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            role="menuitem"
                            onClick={() => closeMenuNow()}
                            className={`group/item block rounded-xl px-3 py-2.5 transition-colors duration-150 ${
                              itemActive ? 'bg-slate-50' : 'hover:bg-slate-50/90'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="text-xs font-bold"
                                style={itemActive ? { color: theme.hex } : { color: '#0F172A' }}
                              >
                                {item.label}
                              </span>
                              <ArrowRight className="w-3 h-3 text-slate-400 opacity-0 -translate-x-1 transition-all duration-150 group-hover/item:opacity-100 group-hover/item:translate-x-0 shrink-0" />
                            </div>
                            <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                              {item.description}
                            </p>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <a
            href={OPEN_APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-slate-500 hover:text-slate-900 transition-colors hidden sm:inline-block"
          >
            Open App
          </a>
          <Button
            onClick={openPilotModal}
            rightIcon={<ArrowRight className="w-3.5 h-3.5" />}
            size="sm"
            className="px-2.5 sm:px-3 text-[11px] sm:text-xs"
            style={{ backgroundColor: BRAND_THEMES[activeThemeKey].hex }}
          >
            Apply for Pilot
          </Button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs animate-fadeIn"
            onClick={() => setMobileOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[86vw] bg-white h-full shadow-2xl border-r border-slate-200 flex flex-col animate-slideIn">
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100">
              <Link
                to="/"
                aria-label="SchoolChakra"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 min-w-0"
              >
                <img
                  src="/App_logo_light.png"
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  decoding="async"
                  className="w-6 h-6 object-contain shrink-0"
                />
                <Wordmark className="text-xs sm:text-[13px] leading-none" />
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-2">
              {HEADER_NAV_GROUPS.map((group) => {
                if (group.to && !group.items) {
                  return (
                    <Link
                      key={group.id}
                      to={group.to}
                      onClick={() => setMobileOpen(false)}
                      className="block px-3 py-2.5 rounded-xl text-sm font-bold text-slate-900 hover:bg-slate-50"
                    >
                      {group.label}
                    </Link>
                  );
                }

                const expanded = Boolean(mobileExpanded[group.id]);
                return (
                  <div key={group.id} className="rounded-xl border border-slate-200/70 bg-slate-50/50 overflow-hidden">
                    <button
                      type="button"
                      onClick={() => toggleMobileSection(group.id)}
                      aria-expanded={expanded}
                      className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-bold text-slate-900 cursor-pointer"
                    >
                      <span>{group.label}</span>
                      <ChevronDown
                        className={`w-4 h-4 text-slate-400 transition-transform ${
                          expanded ? 'rotate-180 text-slate-700' : ''
                        }`}
                      />
                    </button>
                    {expanded && group.items && (
                      <div className="border-t border-slate-200/70 bg-white py-1.5 px-2 space-y-1">
                        {group.items.map((item) => (
                          <Link
                            key={item.to}
                            to={item.to}
                            onClick={() => setMobileOpen(false)}
                            className="block px-2.5 py-2 rounded-lg text-xs font-semibold text-slate-700 hover:bg-slate-50 hover:text-slate-900"
                          >
                            {item.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            <div className="p-4 border-t border-slate-200 space-y-2.5 bg-slate-50/60">
              <Button
                fullWidth
                size="md"
                onClick={() => {
                  setMobileOpen(false);
                  openPilotModal();
                }}
                rightIcon={<ArrowRight className="w-4 h-4" />}
                style={{ backgroundColor: theme.hex }}
              >
                Apply for Founding Pilot
              </Button>
              <a
                href={OPEN_APP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-center text-xs font-semibold text-slate-600 hover:text-slate-900 py-1.5"
              >
                Open App
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
