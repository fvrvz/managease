import { apiClient } from './client';

export type JobStatus = 'draft' | 'published' | 'closed';
export type ApplicationStage = 'applied' | 'screening' | 'interview' | 'offer' | 'rejected';

export interface HiringJobDto {
  id: number;
  slug: string;
  title: string;
  department: string;
  location: string;
  employment_type: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  compensation_range: string | null;
  status: JobStatus;
  published_at: string | null;
  applications_count: number;
  created_at: string;
  updated_at: string;
}

export interface HiringApplicationDto {
  id: number;
  job_posting_id: number;
  job_title: string | null;
  candidate_name: string;
  candidate_email: string;
  portfolio_url: string | null;
  linkedin_url: string | null;
  cover_note: string | null;
  stage: ApplicationStage;
  internal_notes: string | null;
  storage_provider: string;
  has_resume: boolean;
  resume_filename: string | null;
  created_at: string;
}

export interface UpsertJobPayload {
  title: string;
  department: string;
  location: string;
  employment_type: string;
  summary: string;
  compensation_range?: string;
  status: JobStatus;
  responsibilities?: string[];
  requirements?: string[];
}

export async function listHiringJobs(): Promise<HiringJobDto[]> {
  const res = await apiClient.get<{ data: HiringJobDto[] }>('/api/v1/hiring/jobs');
  return res.data.data;
}

export async function createHiringJob(payload: UpsertJobPayload): Promise<HiringJobDto> {
  const res = await apiClient.post<{ data: HiringJobDto }>('/api/v1/hiring/jobs', payload);
  return res.data.data;
}

export async function updateHiringJob(id: number, payload: Partial<UpsertJobPayload>): Promise<HiringJobDto> {
  const res = await apiClient.patch<{ data: HiringJobDto }>(`/api/v1/hiring/jobs/${id}`, payload);
  return res.data.data;
}

export async function deleteHiringJob(id: number): Promise<void> {
  await apiClient.delete(`/api/v1/hiring/jobs/${id}`);
}

export async function listHiringApplications(jobId?: number): Promise<HiringApplicationDto[]> {
  const res = await apiClient.get<{ data: HiringApplicationDto[] }>('/api/v1/hiring/applications', {
    params: jobId ? { job_posting_id: jobId } : undefined,
  });
  return res.data.data;
}

export async function updateApplication(
  id: number,
  payload: { stage?: ApplicationStage; internal_notes?: string },
): Promise<HiringApplicationDto> {
  const res = await apiClient.patch<{ data: HiringApplicationDto }>(`/api/v1/hiring/applications/${id}`, payload);
  return res.data.data;
}

export async function getApplicationResumeUrl(id: number): Promise<string | null> {
  const res = await apiClient.get<{ data: { url: string | null } }>(`/api/v1/hiring/applications/${id}/resume`);
  return res.data.data.url;
}
