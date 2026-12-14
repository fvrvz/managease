import { createSignal, Show, For } from 'solid-js';
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  Copy,
  FileSpreadsheet,
  GitBranch,
  Github,
  Kanban,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from 'lucide-solid';

type WorkbenchTab = 'board' | 'ai' | 'hiring';

const CAPABILITIES = [
  {
    num: '01',
    title: 'Zero-Friction Kanban & Sprint Delivery',
    desc: 'Cycle-aware sprints, customizable workflow state machines, WIP limits, and sub-millisecond SolidJS board transitions without Jira-style clutter.',
    tags: ['Drag & Drop', 'Custom Workflows', 'Burndown Analytics'],
  },
  {
    num: '02',
    title: 'AI Smart Plan & Excel Ingestion',
    desc: 'Drop messy spreadsheets or roadmaps and let Gemini or OpenAI normalize epics, priorities, estimates, and dependencies into sprint-ready backlogs.',
    tags: ['Excel / CSV Parser', 'LLM Structuring', 'Bulk Commit'],
  },
  {
    num: '03',
    title: 'Built-In Hiring & Careers ATS',
    desc: 'Publish open roles directly to your public careers page, store candidate resumes in Tigris / R2 / S3, and track interview stages in one workspace.',
    tags: ['Public Jobs API', 'Tigris / R2 / S3', 'Resend Notifications'],
  },
  {
    num: '04',
    title: 'Enterprise Auth & GitHub Automation',
    desc: 'Native OpenID Connect (AuthForest), Devise JWT sessions, Pundit RBAC policies, and automated GitHub PR/commit issue transitions.',
    tags: ['OIDC SSO', 'Pundit RBAC', 'GitHub Webhooks'],
  },
] as const;

const COMPARISON_ROWS = [
  { feature: 'Self-Hostable Docker & Cloud Stack', managease: 'Included (MIT)', legacy: 'Expensive Enterprise Tier' },
  { feature: 'AI Excel-to-Sprint Plan Parser', managease: 'Native (Gemini / OpenAI)', legacy: 'Paid Marketplace Add-on' },
  { feature: 'Integrated Hiring & Careers ATS', managease: 'Built-in + Public API', legacy: 'Separate Tool Required' },
  { feature: 'Configurable S3 / Tigris / R2 Storage', managease: '1-Env-Var Switch', legacy: 'Vendor Locked' },
  { feature: 'UI Responsiveness', managease: 'Fine-Grained SolidJS', legacy: 'Heavy SPA Bundle' },
] as const;

export function ShowcaseApp() {
  const [activeTab, setActiveTab] = createSignal<WorkbenchTab>('board');
  const [copied, setCopied] = createSignal(false);

  const dockerCmd = 'git clone https://github.com/FaySoLabs/managease.git && cd managease && docker compose up -d';

  const copyCommand = async () => {
    await navigator.clipboard.writeText(dockerCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div class="min-h-screen bg-[#07090F] text-slate-100 flex flex-col font-sans selection:bg-[#6C3BFF] selection:text-white overflow-x-clip">
      {/* Subtle Architectural Backdrop */}
      <div class="fixed inset-0 pointer-events-none z-0">
        <div class="absolute -top-48 left-1/2 -translate-x-1/2 w-[960px] h-[480px] bg-[radial-gradient(ellipse_at_center,rgba(108,59,255,0.16),rgba(59,160,255,0.08)_45%,transparent_72%)] blur-2xl" />
        <div class="absolute inset-0 bg-grid-pattern opacity-35" />
      </div>

      {/* Navbar */}
      <header class="sticky top-0 z-50 backdrop-blur-xl bg-[#07090F]/80 border-b border-white/[0.08]">
        <div class="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <a href="#top" class="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}brands/managease-dark.svg`}
              alt="Managease"
              width="160"
              height="36"
              class="h-8 w-auto"
            />
            <span class="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/[0.06] text-slate-300 border border-white/10">
              v2.1
            </span>
          </a>

          <nav class="hidden md:flex items-center gap-7 text-[13px] font-medium text-slate-400">
            <a href="#workbench" class="hover:text-white transition">Workbench</a>
            <a href="#capabilities" class="hover:text-white transition">Capabilities</a>
            <a href="#comparison" class="hover:text-white transition">Comparison</a>
            <a href="#deploy" class="hover:text-white transition">Deploy</a>
          </nav>

          <div class="flex items-center gap-2.5">
            <a
              href="https://github.com/FaySoLabs/managease"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-300 hover:text-white border border-white/10 hover:border-white/25 transition"
            >
              <Github class="w-3.5 h-3.5" />
              <span class="hidden sm:inline">GitHub</span>
            </a>
            <a
              href="https://managease.byfaraaz.com"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#3BA0FF] hover:opacity-95 transition shadow-lg shadow-[#6C3BFF]/25"
            >
              <span>Open App</span>
              <ArrowUpRight class="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </header>

      <main id="top" class="relative z-10 flex-1">
        {/* Editorial Hero */}
        <section class="pt-16 pb-14 sm:pt-24 sm:pb-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
          <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-white/10 bg-white/[0.04] text-xs font-medium text-slate-300 mb-7">
            <span class="w-1.5 h-1.5 rounded-full bg-[#3BA0FF]" />
            <span>Project Delivery · AI Planning · Hiring ATS</span>
          </div>

          <h1 class="text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.04em] leading-[1.04] text-white max-w-4xl mx-auto">
            Team operations built for{' '}
            <span class="bg-gradient-to-r from-[#8B5CF6] via-[#3BA0FF] to-[#70D6C2] bg-clip-text text-transparent">
              high-velocity shipping.
            </span>
          </h1>

          <p class="mt-6 text-base sm:text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Managease unites sprint execution, AI-structured roadmaps, and company hiring pipelines
            inside a fast SolidJS &amp; Rails 8 workspace you can self-host anywhere.
          </p>

          <div class="mt-9 flex flex-wrap items-center justify-center gap-3.5">
            <a
              href="https://managease.byfaraaz.com"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-[#6C3BFF] to-[#3BA0FF] shadow-xl shadow-[#6C3BFF]/30 hover:translate-y-[-1px] transition"
            >
              Launch Managease
              <ArrowRight class="w-4 h-4" />
            </a>
            <a
              href="#workbench"
              class="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold text-slate-200 border border-white/15 bg-white/[0.04] hover:bg-white/[0.08] transition"
            >
              Explore Workbench
            </a>
          </div>
        </section>

        {/* Interactive Architectural Workbench */}
        <section id="workbench" class="px-4 sm:px-6 max-w-6xl mx-auto pb-20">
          <div class="rounded-2xl border border-white/10 bg-[#0C101A]/90 backdrop-blur-xl overflow-hidden shadow-2xl shadow-black/60">
            <div class="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-white/[0.08] bg-white/[0.02]">
              <div class="flex items-center gap-2">
                <span class="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span class="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span class="w-2.5 h-2.5 rounded-full bg-white/15" />
                <span class="ml-3 text-xs font-mono text-slate-400">managease-workspace</span>
              </div>

              <div class="inline-flex p-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                <button
                  type="button"
                  onClick={() => setActiveTab('board')}
                  class={`px-3.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                    activeTab() === 'board' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Kanban class="w-3.5 h-3.5" />
                  Sprint Board
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('ai')}
                  class={`px-3.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                    activeTab() === 'ai' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Sparkles class="w-3.5 h-3.5" />
                  AI Plan Import
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('hiring')}
                  class={`px-3.5 py-1 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 transition ${
                    activeTab() === 'hiring' ? 'bg-white text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  <Briefcase class="w-3.5 h-3.5" />
                  Hiring &amp; ATS
                </button>
              </div>
            </div>

            <div class="p-5 sm:p-8">
              <Show when={activeTab() === 'board'}>
                <div class="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/[0.08] border border-white/[0.08] rounded-xl overflow-hidden">
                  <div class="bg-[#0B0F19] p-4 space-y-3">
                    <div class="flex items-center justify-between text-xs font-semibold text-slate-400">
                      <span>BACKLOG</span>
                      <span class="font-mono">02</span>
                    </div>
                    <div class="p-3.5 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                      <div class="text-[11px] font-mono text-[#3BA0FF]">MNG-104</div>
                      <div class="text-sm font-semibold text-white mt-1">Configurable Tigris / R2 Storage Adapter</div>
                    </div>
                    <div class="p-3.5 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                      <div class="text-[11px] font-mono text-[#3BA0FF]">MNG-108</div>
                      <div class="text-sm font-semibold text-white mt-1">Resend Interview Invite Templates</div>
                    </div>
                  </div>
                  <div class="bg-[#0B0F19] p-4 space-y-3">
                    <div class="flex items-center justify-between text-xs font-semibold text-[#8B5CF6]">
                      <span>IN PROGRESS</span>
                      <span class="font-mono">02</span>
                    </div>
                    <div class="p-3.5 rounded-lg border border-[#6C3BFF]/40 bg-[#6C3BFF]/10">
                      <div class="text-[11px] font-mono text-[#A78BFA]">MNG-99</div>
                      <div class="text-sm font-semibold text-white mt-1">AuthForest OIDC Multi-Org Sync</div>
                    </div>
                    <div class="p-3.5 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                      <div class="text-[11px] font-mono text-[#A78BFA]">MNG-101</div>
                      <div class="text-sm font-semibold text-white mt-1">FaySo Careers Live Webhook</div>
                    </div>
                  </div>
                  <div class="bg-[#0B0F19] p-4 space-y-3">
                    <div class="flex items-center justify-between text-xs font-semibold text-emerald-400">
                      <span>SHIPPED</span>
                      <span class="font-mono">02</span>
                    </div>
                    <div class="p-3.5 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                      <div class="text-[11px] font-mono text-emerald-400">MNG-94</div>
                      <div class="text-sm font-semibold text-white mt-1">AI Excel Plan Parser (Gemini 2.5)</div>
                    </div>
                    <div class="p-3.5 rounded-lg border border-white/[0.08] bg-white/[0.02]">
                      <div class="text-[11px] font-mono text-emerald-400">MNG-96</div>
                      <div class="text-sm font-semibold text-white mt-1">Mobile Responsive Navigation Rail</div>
                    </div>
                  </div>
                </div>
              </Show>

              <Show when={activeTab() === 'ai'}>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div class="p-5 rounded-xl border border-white/[0.08] bg-white/[0.02] space-y-3">
                    <div class="flex items-center gap-2 text-xs font-mono text-slate-400">
                      <FileSpreadsheet class="w-4 h-4 text-[#3BA0FF]" />
                      <span>q4_product_roadmap.xlsx</span>
                    </div>
                    <p class="text-sm text-slate-300 leading-relaxed">
                      Upload raw Excel/CSV plans. Managease extracts epics, dependencies, story points, and
                      assigns owners automatically before committing to PostgreSQL.
                    </p>
                  </div>
                  <div class="p-5 rounded-xl border border-[#6C3BFF]/30 bg-[#6C3BFF]/[0.06] font-mono text-xs text-slate-200 space-y-2">
                    <div class="text-[#3BA0FF]">// AI Structured Output</div>
                    <div>✓ 4 Epics detected &amp; mapped</div>
                    <div>✓ 24 Issues normalized with priorities</div>
                    <div>✓ Sprint 14 velocity balanced (42 pts)</div>
                  </div>
                </div>
              </Show>

              <Show when={activeTab() === 'hiring'}>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
                  <div class="space-y-2.5">
                    <div class="text-xs font-mono uppercase tracking-wider text-[#3BA0FF]">
                      Managease ATS → fayso.org/careers
                    </div>
                    <h3 class="text-xl font-semibold text-white">
                      Publish roles once. Manage candidates end to end.
                    </h3>
                    <p class="text-sm text-slate-400 leading-relaxed">
                      Draft, publish, and close positions directly inside Managease. Candidate resumes stream
                      straight to Tigris / R2 / S3 while Resend handles automated confirmations.
                    </p>
                  </div>
                  <div class="border border-white/[0.08] rounded-xl divide-y divide-white/[0.08] bg-[#0B0F19]">
                    <div class="px-4 py-3 flex items-center justify-between text-xs">
                      <span class="font-semibold text-white">Senior Product Engineer</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">Published</span>
                    </div>
                    <div class="px-4 py-3 flex items-center justify-between text-xs">
                      <span class="font-semibold text-white">Product &amp; Systems Designer</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400">Published</span>
                    </div>
                    <div class="px-4 py-3 flex items-center justify-between text-xs">
                      <span class="font-semibold text-white">AI &amp; Backend Engineer</span>
                      <span class="px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400">Draft</span>
                    </div>
                  </div>
                </div>
              </Show>
            </div>
          </div>
        </section>

        {/* Asymmetric 12-Column Capabilities Split */}
        <section id="capabilities" class="py-20 px-4 sm:px-6 max-w-6xl mx-auto border-t border-white/[0.08]">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div class="lg:col-span-4 lg:sticky lg:top-24 space-y-4">
              <div class="text-xs font-mono uppercase tracking-widest text-[#3BA0FF]">Capabilities</div>
              <h2 class="text-3xl font-bold tracking-tight text-white">
                Built for teams that ship weekly.
              </h2>
              <p class="text-sm text-slate-400 leading-relaxed">
                Every workflow in Managease prioritizes clarity, keyboard speed, and clean data ownership.
              </p>
            </div>

            <div class="lg:col-span-8 border-t border-white/[0.08] divide-y divide-white/[0.08]">
              <For each={CAPABILITIES}>
                {(cap) => (
                  <article class="py-7 grid grid-cols-1 sm:grid-cols-12 gap-4 group">
                    <div class="sm:col-span-2 font-mono text-xs font-bold text-slate-500 group-hover:text-[#3BA0FF] transition pt-1">
                      {cap.num}
                    </div>
                    <div class="sm:col-span-10 space-y-2.5">
                      <h3 class="text-lg font-semibold text-white">{cap.title}</h3>
                      <p class="text-sm text-slate-400 leading-relaxed">{cap.desc}</p>
                      <div class="flex flex-wrap gap-3 pt-1">
                        <For each={cap.tags}>
                          {(tag) => (
                            <span class="text-xs font-mono text-slate-500">{tag}</span>
                          )}
                        </For>
                      </div>
                    </div>
                  </article>
                )}
              </For>
            </div>
          </div>
        </section>

        {/* Swiss 1px Hairline Comparison Matrix */}
        <section id="comparison" class="py-20 px-4 sm:px-6 max-w-5xl mx-auto border-t border-white/[0.08]">
          <div class="mb-10">
            <div class="text-xs font-mono uppercase tracking-widest text-[#3BA0FF]">Why Managease</div>
            <h2 class="text-3xl font-bold tracking-tight text-white mt-2">Engineered without bloat.</h2>
          </div>

          <div class="rounded-2xl border border-white/10 overflow-hidden bg-white/[0.02]">
            <table class="w-full text-left border-collapse text-sm">
              <thead>
                <tr class="border-b border-white/10 bg-white/[0.03] text-xs font-mono uppercase tracking-wider text-slate-400">
                  <th class="py-3.5 px-5">Capability</th>
                  <th class="py-3.5 px-5 text-white">Managease</th>
                  <th class="py-3.5 px-5">Legacy PM Suites</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-white/[0.08]">
                <For each={COMPARISON_ROWS}>
                  {(row) => (
                    <tr class="hover:bg-white/[0.02] transition">
                      <td class="py-4 px-5 font-medium text-slate-200">{row.feature}</td>
                      <td class="py-4 px-5 text-emerald-400 font-semibold">{row.managease}</td>
                      <td class="py-4 px-5 text-slate-500">{row.legacy}</td>
                    </tr>
                  )}
                </For>
              </tbody>
            </table>
          </div>
        </section>

        {/* Self-Host / Deploy Section */}
        <section id="deploy" class="py-20 px-4 sm:px-6 max-w-4xl mx-auto border-t border-white/[0.08] text-center">
          <div class="inline-flex items-center gap-2 text-xs font-mono text-[#3BA0FF] mb-3">
            <Terminal class="w-4 h-4" />
            <span>Self-Host in Seconds</span>
          </div>
          <h2 class="text-3xl font-bold tracking-tight text-white">
            Own your sprints, roadmaps, and candidate data.
          </h2>
          <div class="mt-7 flex items-center justify-between gap-3 px-4 py-3 rounded-xl border border-white/10 bg-[#0B0F19] text-left font-mono text-xs text-slate-300 overflow-x-auto">
            <span class="truncate">$ {dockerCmd}</span>
            <button
              type="button"
              onClick={() => void copyCommand()}
              class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-white transition"
            >
              {copied() ? <Check class="w-3.5 h-3.5 text-emerald-400" /> : <Copy class="w-3.5 h-3.5" />}
              <span>{copied() ? 'Copied' : 'Copy'}</span>
            </button>
          </div>
          <div class="mt-6 flex flex-wrap justify-center gap-6 text-xs text-slate-400">
            <span class="inline-flex items-center gap-1.5"><Layers class="w-3.5 h-3.5 text-[#3BA0FF]" /> SolidJS + Tailwind</span>
            <span class="inline-flex items-center gap-1.5"><GitBranch class="w-3.5 h-3.5 text-[#8B5CF6]" /> Rails 8 + PostgreSQL</span>
            <span class="inline-flex items-center gap-1.5"><ShieldCheck class="w-3.5 h-3.5 text-emerald-400" /> AuthForest OIDC Ready</span>
          </div>
        </section>
      </main>

      {/* Footer with Powered by FaySo & Official Handles */}
      <footer class="relative z-10 border-t border-white/[0.08] py-8 px-4 sm:px-6">
        <div class="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs text-slate-400">
          <a
            href="https://fayso.org"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 text-slate-300 hover:text-white transition"
          >
            <span>Powered by</span>
            <img
              src={`${import.meta.env.BASE_URL}fayso-logo-dark.svg`}
              alt="FaySo"
              width="72"
              height="20"
              class="h-4 w-auto"
            />
          </a>

          <div class="flex items-center gap-5">
            <a href="https://github.com/FaySoLabs" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">GitHub</a>
            <a href="https://linkedin.com/company/fayso" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">LinkedIn</a>
            <a href="https://x.com/FaySoLabs" target="_blank" rel="noopener noreferrer" class="hover:text-white transition">X</a>
            <span>© {new Date().getFullYear()} FaySo</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
