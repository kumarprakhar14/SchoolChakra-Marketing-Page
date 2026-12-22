'use client';

import { useState, type ReactNode } from 'react';
import { Check } from 'lucide-react';

function renderInlineCode(text: string): ReactNode {
  const parts = text.split(/(`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`')) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 font-mono text-[0.85em] text-slate-800"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return part;
  });
}

interface ResourceChecklistProps {
  items: string[];
}

export function ResourceChecklist({ items }: ResourceChecklistProps) {
  const [checked, setChecked] = useState<boolean[]>(() => items.map(() => false));
  const completedCount = checked.filter(Boolean).length;

  const toggleItem = (index: number) => {
    setChecked((prev) => prev.map((value, idx) => (idx === index ? !value : value)));
  };

  return (
    <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-200/80">
        <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-500">
          Interactive Checklist
        </span>
        <span className="text-[11px] font-mono font-semibold text-slate-600">
          {completedCount} / {items.length} checked
        </span>
      </div>

      <ul className="space-y-2.5">
        {items.map((item, idx) => {
          const isChecked = checked[idx];
          return (
            <li key={item}>
              <label className="flex items-start gap-3 cursor-pointer group select-none">
                <input
                  type="checkbox"
                  checked={isChecked}
                  onChange={() => toggleItem(idx)}
                  className="sr-only"
                />
                <span
                  aria-hidden="true"
                  className={`mt-0.5 w-4.5 h-4.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    isChecked
                      ? 'bg-brand border-transparent text-white'
                      : 'bg-white border-slate-300 group-hover:border-slate-400'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                </span>
                <span
                  className={`text-sm leading-relaxed transition-colors ${
                    isChecked ? 'line-through text-slate-400' : 'text-slate-700'
                  }`}
                >
                  {renderInlineCode(item)}
                </span>
              </label>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
