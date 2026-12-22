'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { AlertCircle, Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface SelectDropdownProps {
  id?: string;
  value: string;
  onChange: (value: string) => void;
  onBlur?: () => void;
  options: readonly SelectOption[];
  placeholder?: string;
  required?: boolean;
  error?: string;
  className?: string;
}

export function SelectDropdown({
  id,
  value,
  onChange,
  onBlur,
  options,
  placeholder = 'Select an option',
  required = false,
  error,
  className = '',
}: SelectDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const generatedId = useId();
  const triggerId = id || generatedId;
  const listboxId = `${triggerId}-listbox`;

  const selectedOption = options.find((opt) => opt.value === value);

  // Close when clicking outside or pressing Escape (before parent modals close)
  useEffect(() => {
    if (!isOpen) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
        onBlur?.();
      }
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleEscape, true);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleEscape, true);
    };
  }, [isOpen, onBlur]);

  const openMenu = () => {
    const selectedIdx = options.findIndex((opt) => opt.value === value);
    setActiveIndex(selectedIdx >= 0 ? selectedIdx : 0);
    setIsOpen(true);
  };

  const selectOption = (optionValue: string) => {
    onChange(optionValue);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openMenu();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex((prev) => (prev + 1) % options.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex((prev) => (prev - 1 + options.length) % options.length);
        break;
      case 'Home':
        e.preventDefault();
        setActiveIndex(0);
        break;
      case 'End':
        e.preventDefault();
        setActiveIndex(options.length - 1);
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (activeIndex >= 0 && options[activeIndex]) {
          selectOption(options[activeIndex].value);
        }
        break;
      case 'Escape':
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        break;
      case 'Tab':
        setIsOpen(false);
        break;
    }
  };

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      <button
        ref={buttonRef}
        id={triggerId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-required={required || undefined}
        aria-invalid={Boolean(error) || undefined}
        onClick={() => (isOpen ? setIsOpen(false) : openMenu())}
        onBlur={() => {
          if (!isOpen) onBlur?.();
        }}
        onKeyDown={handleKeyDown}
        className={`w-full px-3.5 py-2 rounded-xl border bg-white text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-all duration-150 cursor-pointer focus:outline-none ${
          error
            ? 'border-rose-400 ring-2 ring-rose-500/20'
            : isOpen
              ? 'border-brand ring-2 ring-[var(--brand-ring)] shadow-xs'
              : 'border-slate-300 hover:border-slate-400 focus:border-brand focus:ring-2 focus:ring-[var(--brand-ring)]'
        }`}
      >
        <span className="flex items-center gap-2 min-w-0">
          {selectedOption?.icon && (
            <span className="shrink-0 text-brand">{selectedOption.icon}</span>
          )}
          <span
            className={`truncate ${
              selectedOption ? 'text-slate-900 font-medium' : 'text-slate-400 font-normal'
            }`}
          >
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 shrink-0 transition-transform duration-200 ${
            isOpen ? 'rotate-180 text-brand' : 'text-slate-400'
          }`}
        />
      </button>

      {isOpen && (
        <ul
          id={listboxId}
          role="listbox"
          aria-labelledby={triggerId}
          className="absolute left-0 right-0 top-full mt-2 z-50 rounded-2xl border border-slate-200/90 bg-white shadow-[0_20px_50px_-15px_rgba(15,23,42,0.16)] p-1.5 space-y-0.5 animate-dropdownIn"
        >
          {options.map((option, idx) => {
            const isSelected = option.value === value;
            const isHighlighted = idx === activeIndex;
            return (
              <li
                key={option.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseDown={(e) => {
                  // Prevent trigger blur before selection runs
                  e.preventDefault();
                }}
                onClick={() => selectOption(option.value)}
                className={`flex items-center justify-between gap-2 px-2.5 py-2 rounded-xl text-xs sm:text-sm transition-colors duration-150 cursor-pointer ${
                  isSelected
                    ? 'bg-brand-light text-brand font-semibold'
                    : isHighlighted
                      ? 'bg-slate-50 text-slate-900 font-medium'
                      : 'text-slate-700 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className="flex items-center gap-2 min-w-0">
                  {option.icon && (
                    <span
                      className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-white text-brand shadow-2xs border border-brand-border'
                          : 'bg-slate-100 text-slate-500'
                      }`}
                    >
                      {option.icon}
                    </span>
                  )}
                  <span className="truncate">{option.label}</span>
                </span>
                {isSelected && <Check className="w-3.5 h-3.5 text-brand shrink-0" strokeWidth={2.75} />}
              </li>
            );
          })}
        </ul>
      )}

      <div
        aria-hidden={!error}
        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
          error ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p
            role={error ? 'alert' : undefined}
            className="mt-1 flex items-center gap-1.5 text-xs font-normal text-rose-600/90 leading-snug"
          >
            <AlertCircle className="w-[13px] h-[13px] shrink-0" />
            <span>{error || '\u00A0'}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
