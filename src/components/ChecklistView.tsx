import React, { useState } from 'react';
import { Check, Plus, RotateCcw, Trash2 } from 'lucide-react';
import { ChecklistItem } from '../data/routeData';

interface ChecklistViewProps {
  items: ChecklistItem[];
  onToggleItem: (id: string) => void;
  onAddItem: (label: string, category: ChecklistItem['category'], essential: boolean) => void;
  onDeleteItem: (id: string) => void;
  onResetChecklist: () => void;
}

const CATEGORIES: Array<'All' | ChecklistItem['category']> = [
  'All',
  'Vehicle & Docs',
  'Mountain Driving',
  'Trek Gear',
  'Warm Layers',
  'Essentials',
];

export const ChecklistView: React.FC<ChecklistViewProps> = ({
  items,
  onToggleItem,
  onAddItem,
  onDeleteItem,
  onResetChecklist,
}) => {
  const [activeCategory, setActiveCategory] = useState<'All' | ChecklistItem['category']>('All');
  const [newLabel, setNewLabel] = useState('');
  const [newCategory, setNewCategory] = useState<ChecklistItem['category']>('Essentials');
  const [newEssential, setNewEssential] = useState(false);

  const completedCount = items.filter((i) => i.checked).length;
  const pct = items.length > 0 ? Math.round((completedCount / items.length) * 100) : 0;

  const visibleItems =
    activeCategory === 'All'
      ? items
      : items.filter((i) => i.category === activeCategory);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newLabel.trim();
    if (!trimmed) return;
    onAddItem(trimmed, newCategory, newEssential);
    setNewLabel('');
    setNewEssential(false);
  };

  return (
    <section aria-label="Road trip packing and vehicle checklist" className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#D8CCB5]">
        <div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#1F2429]">
            Packing &amp; Readiness Checklist
          </h2>
          <p className="text-sm text-[#5A5750] mt-2 tabular-nums">
            {completedCount} of {items.length} packed ({pct}%) · Progress saves automatically on this device
          </p>
        </div>
        <button
          type="button"
          onClick={onResetChecklist}
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-[#4A4E52] border border-[#D4C7AF] rounded hover:bg-[#EBE3D3] transition-colors self-start sm:self-auto whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8683C]"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset List
        </button>
      </div>

      {/* Slim editorial progress bar */}
      <div className="w-full h-2 bg-[#E3D8C5] rounded-full overflow-hidden" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div
          className="h-full bg-[#C8683C] transition-transform duration-300 origin-left"
          style={{ transform: `scaleX(${pct / 100})` }}
        />
      </div>

      {/* Category filter bar + custom item composer */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-[#E9E0CE] rounded-md self-start">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 text-xs font-medium rounded whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-[#C8683C] ${
                  active
                    ? 'bg-[#FAF6EE] text-[#1F2429] shadow-xs'
                    : 'text-[#5A5750] hover:text-[#1F2429]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <form onSubmit={handleSubmit} className="flex flex-wrap sm:flex-nowrap items-center gap-2">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Add custom gear or reminder..."
            aria-label="New checklist item"
            className="flex-1 min-w-[200px] px-3 py-2 text-xs bg-[#FAF6EE] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
          />
          <select
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value as ChecklistItem['category'])}
            aria-label="Item category"
            className="px-2.5 py-2 text-xs bg-[#FAF6EE] border border-[#D4C7AF] rounded text-[#1F2429] focus:outline-none focus:border-[#C8683C]"
          >
            {CATEGORIES.slice(1).map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          <label className="inline-flex items-center gap-1.5 text-xs text-[#4A4E52] px-1 whitespace-nowrap cursor-pointer select-none">
            <input
              type="checkbox"
              checked={newEssential}
              onChange={(e) => setNewEssential(e.target.checked)}
              className="accent-[#C8683C]"
            />
            Essential
          </label>
          <button
            type="submit"
            className="inline-flex items-center gap-1 px-3.5 py-2 text-xs font-medium bg-[#1F2429] text-[#FAF6EE] rounded hover:bg-[#32383F] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#C8683C]"
          >
            <Plus className="w-3.5 h-3.5" />
            Add
          </button>
        </form>
      </div>

      {/* Checklist rows */}
      {visibleItems.length === 0 ? (
        <p className="text-sm text-[#6B665D] py-8 text-center border-y border-[#D8CCB5]">
          No items in this category yet. Add one above to get started.
        </p>
      ) : (
        <ul className="divide-y divide-[#D8CCB5] border-y border-[#D8CCB5]">
          {visibleItems.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-4 py-3.5 px-2 hover:bg-[#EBE3D3]/40 transition-colors">
              <button
                type="button"
                onClick={() => onToggleItem(item.id)}
                className="flex items-center gap-3.5 text-left flex-1 min-w-0 focus-visible:outline-2 focus-visible:outline-[#C8683C] rounded"
              >
                <span
                  aria-hidden="true"
                  className={`w-5 h-5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                    item.checked
                      ? 'bg-[#2F4234] border-[#2F4234] text-[#FAF6EE]'
                      : 'bg-[#FAF6EE] border-[#B9AB91]'
                  }`}
                >
                  {item.checked && <Check className="w-3.5 h-3.5" strokeWidth={2.5} />}
                </span>
                <div className="min-w-0 flex-1">
                  <span
                    className={`text-sm block ${
                      item.checked ? 'line-through text-[#7B766C]' : 'text-[#1F2429] font-medium'
                    }`}
                  >
                    {item.label}
                  </span>
                  <span className="text-[11px] text-[#6B665D] block mt-0.5">
                    {item.category}
                    {item.essential ? ' · Essential' : ''}
                  </span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => onDeleteItem(item.id)}
                aria-label={`Remove ${item.label}`}
                className="p-2 text-[#7B766C] hover:text-[#A64F27] transition-colors shrink-0 rounded focus-visible:outline-2 focus-visible:outline-[#C8683C]"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};
