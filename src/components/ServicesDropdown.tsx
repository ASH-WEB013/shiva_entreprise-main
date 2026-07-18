import React, { useEffect, useRef, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { ChevronDown } from 'lucide-react';

const services = [
  { label: 'Web Development', path: '/services/web-development' },
  { label: 'E-Commerce Development', path: '/services/e-commerce-development' },
  { label: 'School Management System', path: '/services/school-management-system' },
  { label: 'School Bus Tracking System', path: '/services/school-bus-tracking-system' },
  { label: 'College Management System', path: '/services/college-management-system' },
];

type ServicesDropdownProps = {
  mobile?: boolean;
  onNavigate?: () => void;
  isDarkNavbar?: boolean;
};

export default function ServicesDropdown({ mobile = false, onNavigate, isDarkNavbar = false }: ServicesDropdownProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener('click', onDoc);
    return () => document.removeEventListener('click', onDoc);
  }, []);

  const handleNavigate = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div className={mobile ? 'relative w-full' : 'relative z-50'} ref={ref}>
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((s) => !s)}
        onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
        className={mobile
          ? 'flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-slate-900'
          : `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold tracking-wide transition-all duration-200 ${
              isDarkNavbar
                ? 'text-white/80 hover:text-white hover:bg-white/10'
                : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
            }`
        }
      >
        Services
        <ChevronDown className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180 text-amber-600' : isDarkNavbar ? 'text-white/60' : 'text-slate-500'}`} />
      </button>

      <div
        role="menu"
        aria-hidden={!open}
        className={mobile
          ? `mt-2 space-y-1 overflow-hidden rounded-xl border border-slate-200 bg-white p-2 transition-all duration-200 ${open ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent p-0 opacity-0'}`
          : `absolute left-1/2 top-full z-50 mt-3 w-72 -translate-x-1/2 rounded-xl border border-slate-200 bg-white p-2 shadow-md transition-all duration-200 origin-top ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0 pointer-events-none'}`
        }
      >
        {services.map((s) => (
          <NavLink
            key={s.path}
            to={s.path}
            onClick={handleNavigate}
            role="menuitem"
            className={({ isActive }) => `block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium transition ${isActive ? 'bg-amber-50 text-amber-700' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'}`}
          >
            {s.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}
