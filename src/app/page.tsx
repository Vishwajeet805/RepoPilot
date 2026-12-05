const capabilities = [
  { title: "Repository-aware", description: "Map project structure and retrieve the code context relevant to an issue." },
  { title: "Autonomous execution", description: "Plan changes, edit files, run checks, and iterate on real execution feedback." },
  { title: "Verifiable output", description: "Keep execution isolated and report actual test results before opening a pull request." },
];

const steps = ["Understand issue", "Analyze repository", "Plan implementation", "Write code & tests", "Verify and open PR"];

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-6xl flex-col px-6 py-8 sm:px-10">
      <header className="flex items-center justify-between border-b border-white/10 pb-6">
        <a href="/" className="flex items-center gap-3 font-semibold tracking-tight"><span className="grid size-10 place-items-center rounded-xl bg-cyan-400/10 text-cyan-300">RP</span>RepoPilot</a>
        <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-zinc-400">Autonomous developer agent</span>
      </header>
      <section className="grid flex-1 items-center gap-12 py-20 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/5 px-3 py-1.5 text-xs text-cyan-200"><span className="size-1.5 rounded-full bg-cyan-300" />From issue to pull request</div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">Your autonomous <span className="block text-cyan-300">AI developer.</span></h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-zinc-400">RepoPilot investigates GitHub issues, understands repository context, implements changes, runs tests, and prepares pull requests with verifiable results.</p>
          <div className="mt-9 flex flex-wrap items-center gap-3"><span className="rounded-lg bg-cyan-300 px-5 py-3 text-sm font-semibold text-zinc-950">Agent workspace coming next →</span><span className="rounded-lg border border-white/10 px-5 py-3 text-sm text-zinc-300">Foundation & CI setup</span></div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 shadow-2xl shadow-cyan-950/20">
          <div className="flex items-center justify-between border-b border-white/10 pb-4"><div className="text-sm font-medium">Development pipeline</div><span className="text-xs text-zinc-500">Workflow preview</span></div>
          <ol className="mt-5 space-y-4">{steps.map((step, index) => <li key={step} className="flex items-center gap-3 text-sm"><span className="grid size-7 place-items-center rounded-full border border-white/10 text-xs text-cyan-200">{String(index + 1).padStart(2, "0")}</span><span className="text-zinc-300">{step}</span>{index === 0 ? <span className="ml-auto text-xs text-emerald-300">Ready</span> : null}</li>)}</ol>
          <p className="mt-6 border-t border-white/10 pt-4 text-xs leading-5 text-zinc-500">Execution status will be backed by real tool output and GitHub Actions checks.</p>
        </div>
      </section>
      <section className="grid gap-4 border-t border-white/10 py-8 md:grid-cols-3">{capabilities.map((item) => <article key={item.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5"><h2 className="text-sm font-semibold text-cyan-200">{item.title}</h2><p className="mt-2 text-sm leading-6 text-zinc-400">{item.description}</p></article>)}</section>
      <footer className="border-t border-white/10 py-5 text-xs text-zinc-500">RepoPilot · Built for reliable, reviewable autonomous software development.</footer>
    </main>
  );
}
