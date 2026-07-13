import { GitFork, Plane } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950 px-6 py-10 text-cloud/60">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2 text-white">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500/20 ring-1 ring-sky-400/40">
            <Plane className="h-3.5 w-3.5 -rotate-45 text-sky-400" />
          </span>
          <div>
            <p className="text-sm font-semibold">Airline Data Analysis Project</p>
            <p className="text-xs text-cloud/50">Generated from Jupyter Notebook</p>
          </div>
        </div>

        <a
          href="#"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:border-sky-400/50 hover:text-sky-400"
        >
          <GitFork className="h-4 w-4" />
          GitHub Repository
        </a>
      </div>
    </footer>
  );
}
