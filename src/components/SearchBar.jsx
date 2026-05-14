import { useState } from 'react';

const SUGGESTIONS = [
  'Senior React Engineer',
  'AI / ML Internship',
  'Remote SWE roles',
  'Culture: Collaborative, Hybrid',
  'Quantum-friendly companies',
];

export default function SearchBar() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  const filtered = SUGGESTIONS.filter((s) =>
    s.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="relative">
      <input
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setOpen(true);
        }}
        onFocus={() => setOpen(true)}
        placeholder="Search roles, companies, or culture..."
        className="w-full rounded-md border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-slate-100 placeholder:text-slate-500"
      />
      {open && query && (
        <div className="absolute mt-1 w-full bg-slate-900 border border-slate-700 rounded-md shadow-lg text-xs z-40">
          {filtered.length === 0 && (
            <div className="px-3 py-2 text-slate-400">No suggestions</div>
          )}
          {filtered.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQuery(s);
                setOpen(false);
              }}
              className="block w-full text-left px-3 py-2 hover:bg-slate-800 text-slate-100"
            >
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
