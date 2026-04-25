import { Calculator } from '@/dough/calculator';
import { ThemeToggle } from '@/ui/theme-toggle';

export default function Home() {
  return (
    <div className="min-h-full flex-1 px-4 py-10 font-sans">
      <main className="mx-auto flex w-full max-w-4xl flex-col gap-8">
        <header className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h1 className="text-4xl font-semibold tracking-tight">pieometry</h1>
            <p className="text-ink-muted">
              A pizza dough calculator. Enter your batch and get exact gram amounts per ball and
              for the whole dough.
            </p>
          </div>
          <ThemeToggle />
        </header>
        <Calculator />
      </main>
    </div>
  );
}
