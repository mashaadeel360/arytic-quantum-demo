export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-900/70">
      <div className="mx-auto max-w-6xl px-4 py-3 text-xs text-slate-500 flex justify-between">
        <span>© {new Date().getFullYear()} Arytic Demo</span>
        <span>Built by Aadeel (demo prototype)</span>
      </div>
    </footer>
  );
}
