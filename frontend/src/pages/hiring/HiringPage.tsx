import { createSignal, onMount, Show, For } from 'solid-js';
import { Briefcase, Plus, Users, FileText, Trash2, CheckCircle2, Globe } from 'lucide-solid';
import {
  listHiringJobs,
  createHiringJob,
  updateHiringJob,
  deleteHiringJob,
  listHiringApplications,
  updateApplication,
  getApplicationResumeUrl,
  type HiringJobDto,
  type HiringApplicationDto,
  type JobStatus,
  type ApplicationStage,
} from '@/api/hiring';

const STAGES: ApplicationStage[] = ['applied', 'screening', 'interview', 'offer', 'rejected'];

export const HiringPage = () => {
  const [tab, setTab] = createSignal<'jobs' | 'candidates'>('jobs');
  const [jobs, setJobs] = createSignal<HiringJobDto[]>([]);
  const [applications, setApplications] = createSignal<HiringApplicationDto[]>([]);
  const [loading, setLoading] = createSignal(true);
  const [showCreate, setShowCreate] = createSignal(false);

  const [title, setTitle] = createSignal('');
  const [department, setDepartment] = createSignal('Engineering · FaySo Labs');
  const [location, setLocation] = createSignal('Remote');
  const [employmentType, setEmploymentType] = createSignal('Full-time');
  const [summary, setSummary] = createSignal('');
  const [compensation, setCompensation] = createSignal('');
  const [status, setStatus] = createSignal<JobStatus>('published');
  const [saving, setSaving] = createSignal(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const [jobRows, appRows] = await Promise.all([
        listHiringJobs(),
        listHiringApplications(),
      ]);
      setJobs(jobRows);
      setApplications(appRows);
    } finally {
      setLoading(false);
    }
  };

  onMount(() => {
    void loadData();
  });

  const handleCreate = async (e: Event) => {
    e.preventDefault();
    if (!title().trim() || !summary().trim()) return;
    setSaving(true);
    try {
      const created = await createHiringJob({
        title: title().trim(),
        department: department().trim(),
        location: location().trim(),
        employment_type: employmentType().trim(),
        summary: summary().trim(),
        compensation_range: compensation().trim() || undefined,
        status: status(),
      });
      setJobs((prev) => [created, ...prev]);
      setTitle('');
      setSummary('');
      setCompensation('');
      setShowCreate(false);
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (job: HiringJobDto, nextStatus: JobStatus) => {
    const updated = await updateHiringJob(job.id, { status: nextStatus });
    setJobs((prev) => prev.map((j) => (j.id === job.id ? updated : j)));
  };

  const handleDeleteJob = async (id: number) => {
    await deleteHiringJob(id);
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  const handleStageChange = async (app: HiringApplicationDto, stage: ApplicationStage) => {
    const updated = await updateApplication(app.id, { stage });
    setApplications((prev) => prev.map((a) => (a.id === app.id ? updated : a)));
  };

  const handleOpenResume = async (appId: number) => {
    const url = await getApplicationResumeUrl(appId);
    if (url) window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div class="p-6 max-w-6xl mx-auto space-y-6">
      <div class="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 class="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
            <Briefcase class="w-6 h-6 text-blue-600" />
            Hiring &amp; FaySo Careers ATS
          </h1>
          <p class="text-sm text-slate-500 dark:text-slate-400 mt-1">
            Publish open positions to <span class="font-medium">fayso.org/careers</span> and review candidate pipelines.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowCreate((v) => !v)}
          class="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 transition"
        >
          <Plus class="w-4 h-4" />
          New Job Posting
        </button>
      </div>

      <Show when={showCreate()}>
        <form
          onSubmit={handleCreate}
          class="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 space-y-4 shadow-sm"
        >
          <h2 class="text-base font-semibold text-slate-900 dark:text-white">Publish Role</h2>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
              <span>Role Title *</span>
              <input
                required
                value={title()}
                onInput={(e) => setTitle(e.currentTarget.value)}
                placeholder="Senior Product Engineer"
                class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
              />
            </label>
            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
              <span>Team / Department *</span>
              <input
                required
                value={department()}
                onInput={(e) => setDepartment(e.currentTarget.value)}
                class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
              />
            </label>
            <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
              <span>Location *</span>
              <input
                required
                value={location()}
                onInput={(e) => setLocation(e.currentTarget.value)}
                class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
              />
            </label>
            <div class="grid grid-cols-2 gap-3">
              <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
                <span>Type</span>
                <input
                  value={employmentType()}
                  onInput={(e) => setEmploymentType(e.currentTarget.value)}
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
                />
              </label>
              <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
                <span>Initial Status</span>
                <select
                  value={status()}
                  onChange={(e) => setStatus(e.currentTarget.value as JobStatus)}
                  class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm"
                >
                  <option value="published">Published (Live)</option>
                  <option value="draft">Draft</option>
                </select>
              </label>
            </div>
          </div>

          <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
            <span>Compensation Range (optional)</span>
            <input
              value={compensation()}
              onInput={(e) => setCompensation(e.currentTarget.value)}
              placeholder="e.g. $90k - $130k / Competitive"
              class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
            />
          </label>

          <label class="block text-xs font-semibold text-slate-600 dark:text-slate-300 space-y-1">
            <span>Role Summary *</span>
            <textarea
              required
              rows={3}
              value={summary()}
              onInput={(e) => setSummary(e.currentTarget.value)}
              placeholder="Describe the impact, stack, and ownership of this role..."
              class="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-transparent text-sm"
            />
          </label>

          <div class="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setShowCreate(false)}
              class="px-3.5 py-2 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving()}
              class="px-4 py-2 rounded-lg text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-60"
            >
              {saving() ? 'Saving...' : 'Save Role'}
            </button>
          </div>
        </form>
      </Show>

      <div class="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
        <button
          type="button"
          onClick={() => setTab('jobs')}
          class={`px-3.5 py-1.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 ${
            tab() === 'jobs'
              ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Globe class="w-4 h-4" />
          Job Postings ({jobs().length})
        </button>
        <button
          type="button"
          onClick={() => setTab('candidates')}
          class={`px-3.5 py-1.5 rounded-lg text-sm font-semibold inline-flex items-center gap-2 ${
            tab() === 'candidates'
              ? 'bg-blue-600/10 text-blue-600 dark:text-blue-400'
              : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <Users class="w-4 h-4" />
          Candidates ({applications().length})
        </button>
      </div>

      <Show when={!loading()} fallback={<p class="text-sm text-slate-500">Loading hiring workspace...</p>}>
        <Show when={tab() === 'jobs'}>
          <div class="space-y-3">
            <For each={jobs()}>
              {(job) => (
                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
                  <div class="space-y-1 max-w-2xl">
                    <div class="flex items-center gap-2">
                      <h3 class="font-semibold text-slate-900 dark:text-white">{job.title}</h3>
                      <span
                        class={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                          job.status === 'published'
                            ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                            : job.status === 'draft'
                              ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                              : 'bg-slate-500/15 text-slate-500'
                        }`}
                      >
                        {job.status}
                      </span>
                    </div>
                    <p class="text-xs text-slate-500 dark:text-slate-400">
                      {job.department} · {job.location} · {job.employment_type} · {job.applications_count} applicants
                    </p>
                    <p class="text-sm text-slate-600 dark:text-slate-300">{job.summary}</p>
                  </div>

                  <div class="flex items-center gap-2">
                    <select
                      value={job.status}
                      onChange={(e) => void handleStatusChange(job, e.currentTarget.value as JobStatus)}
                      class="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium"
                    >
                      <option value="published">Published</option>
                      <option value="draft">Draft</option>
                      <option value="closed">Closed</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => void handleDeleteJob(job.id)}
                      class="p-2 rounded-lg text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition"
                      aria-label={`Delete ${job.title}`}
                    >
                      <Trash2 class="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </For>
            <Show when={jobs().length === 0}>
              <p class="text-sm text-slate-500 py-8 text-center">No job postings yet. Create one to publish to FaySo Careers.</p>
            </Show>
          </div>
        </Show>

        <Show when={tab() === 'candidates'}>
          <div class="space-y-3">
            <For each={applications()}>
              {(app) => (
                <div class="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-wrap items-center justify-between gap-4">
                  <div class="space-y-1">
                    <div class="flex items-center gap-2">
                      <span class="font-semibold text-slate-900 dark:text-white">{app.candidate_name}</span>
                      <span class="text-xs text-slate-500">{app.candidate_email}</span>
                      <span class="text-[11px] px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400 font-medium">
                        {app.job_title ?? `Job #${app.job_posting_id}`}
                      </span>
                    </div>
                    <Show when={app.cover_note}>
                      <p class="text-xs text-slate-600 dark:text-slate-300 max-w-2xl">{app.cover_note}</p>
                    </Show>
                    <div class="flex items-center gap-3 text-xs text-slate-500">
                      <span>Storage: {app.storage_provider}</span>
                      <Show when={app.has_resume}>
                        <button
                          type="button"
                          onClick={() => void handleOpenResume(app.id)}
                          class="inline-flex items-center gap-1 text-blue-600 hover:underline font-medium"
                        >
                          <FileText class="w-3.5 h-3.5" />
                          {app.resume_filename ?? 'Download Resume'}
                        </button>
                      </Show>
                    </div>
                  </div>

                  <div class="flex items-center gap-2">
                    <CheckCircle2 class="w-4 h-4 text-slate-400" />
                    <select
                      value={app.stage}
                      onChange={(e) => void handleStageChange(app, e.currentTarget.value as ApplicationStage)}
                      class="px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-xs font-medium capitalize"
                    >
                      <For each={STAGES}>
                        {(s) => <option value={s}>{s}</option>}
                      </For>
                    </select>
                  </div>
                </div>
              )}
            </For>
            <Show when={applications().length === 0}>
              <p class="text-sm text-slate-500 py-8 text-center">No candidate applications received yet.</p>
            </Show>
          </div>
        </Show>
      </Show>
    </div>
  );
};
