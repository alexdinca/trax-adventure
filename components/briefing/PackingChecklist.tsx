'use client';
import React, { useEffect, useState } from 'react';
import { Label } from '@/components/ui/Typography';
import type { CheckGroup } from '@/lib/briefings/types';

/**
 * The packing list (plan §6). Real checkboxes in 56px rows, essentials marked
 * in words, progress as text and a bar. Ticks are kept in the browser under the
 * briefing's original storage key, so riders keep what they already ticked.
 * Loaded after mount, so the server render and the first client render match.
 */
export function PackingChecklist({ groups, storageKey, doneLine }: { groups: CheckGroup[]; storageKey: string; doneLine?: string }) {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setChecked(new Set(JSON.parse(saved) as string[]));
    } catch { /* storage blocked */ }
  }, [storageKey]);

  const save = (next: Set<string>) => {
    setChecked(next);
    try { localStorage.setItem(storageKey, JSON.stringify(Array.from(next))); } catch { /* storage blocked */ }
  };

  const toggle = (id: string) => {
    const next = new Set(checked);
    if (next.has(id)) next.delete(id); else next.add(id);
    save(next);
  };

  const checkable = groups.filter((g) => !g.leaveBehind).flatMap((g) => g.items);
  const total = checkable.length;
  const done = checkable.filter((i) => checked.has(i.id)).length;
  const pct = total ? Math.round((done / total) * 100) : 0;

  const progress = (
    <div className="border-2 border-trax-ink p-4" aria-live="polite">
      <p className="font-sans text-lg font-semibold">
        {done} of {total} packed
        {done === total && doneLine ? <span className="block font-body font-normal mt-1">{doneLine}</span> : null}
      </p>
      <div className="h-2 bg-trax-ink/15 mt-3" aria-hidden="true">
        <div className="h-full bg-trax-burgundy" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );

  return (
    <div>
      <div className="mb-8">{progress}</div>

      {groups.map((group) => (
        <fieldset key={group.title} className="mt-10 first:mt-0">
          <legend className="mb-3">
            <Label>{group.title}</Label>
            {group.leaveBehind && <span className="font-body text-base ml-2">(don&apos;t bring)</span>}
          </legend>

          {group.leaveBehind ? (
            <ul className="border-t border-trax-ink/20">
              {group.items.map((item) => (
                <li key={item.id} className="py-4 border-b border-trax-ink/20">
                  <p className="font-sans text-lg font-semibold">{item.name}</p>
                  {item.note && <p className="font-body text-base text-trax-stone mt-1">{item.note}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <ul className="border-t border-trax-ink/20">
              {group.items.map((item) => {
                const on = checked.has(item.id);
                return (
                  <li key={item.id} className={`border-b border-trax-ink/20 ${item.essential ? 'border-l-4 border-l-trax-burgundy' : 'border-l-4 border-l-transparent'}`}>
                    <label className="flex items-start gap-4 min-h-[56px] py-3 pl-3 pr-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={on}
                        onChange={() => toggle(item.id)}
                        className="mt-1 h-6 w-6 shrink-0 accent-[#8C1D18] cursor-pointer"
                      />
                      <span className="flex-1 min-w-0">
                        <span className={`block font-sans text-lg leading-snug ${on ? 'line-through decoration-2' : 'font-semibold'}`}>{item.name}</span>
                        {item.note && <span className="block font-body text-base text-trax-stone mt-1">{item.note}</span>}
                      </span>
                      {item.essential && (
                        <span className="shrink-0 font-sans text-[14px] font-semibold uppercase tracking-[0.06em] text-trax-burgundy pt-1">Essential</span>
                      )}
                    </label>
                  </li>
                );
              })}
            </ul>
          )}
        </fieldset>
      ))}

      <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
        <div className="flex-1">{progress}</div>
        {done > 0 && (
          <button
            type="button"
            onClick={() => { if (window.confirm('Clear every tick on this packing list?')) save(new Set()); }}
            className="min-h-[48px] px-5 border-2 border-trax-ink font-sans text-base font-semibold hover:bg-trax-ink hover:text-trax-bone"
          >
            Clear ticks
          </button>
        )}
      </div>
    </div>
  );
}
