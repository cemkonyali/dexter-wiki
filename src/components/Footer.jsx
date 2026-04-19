export default function Footer() {
  return (
    <footer className="border-t border-red-900/30 bg-neutral-950 py-8 mt-16">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-red-800 tracking-widest text-sm">
          DEXTER WIKI — THE DARK PASSENGER
        </div>
        <div className="text-neutral-600 font-mono text-xs">
          Data provided by{' '}
          <a
            href="https://www.tvmaze.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-red-800 hover:text-red-600 underline transition-colors"
          >
            TVMaze API
          </a>
        </div>
        <div className="text-neutral-700 font-mono text-xs">
          SE 3355 — Web Programming Midterm
        </div>
      </div>
    </footer>
  );
}
