import type { RealReviewItem, StudioWorkItem, WorkKind } from '../data/studioData';

async function parseJsonOrThrow<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as { error?: string } & T;
  if (!res.ok) {
    throw new Error(data.error || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchWorks(): Promise<StudioWorkItem[]> {
  const res = await fetch('/api/works');
  const data = await parseJsonOrThrow<{ works: StudioWorkItem[] }>(res);
  return data.works;
}

export async function uploadStudioWork(input: {
  studioUsername: string;
  kind: WorkKind;
  title: string;
  category: string;
  format: string;
  durationOrSize: string;
  client: string;
  description: string;
  file?: File | null;
  externalUrl?: string;
}): Promise<StudioWorkItem> {
  const formData = new FormData();
  formData.append('studioUsername', input.studioUsername);
  formData.append('kind', input.kind);
  formData.append('title', input.title);
  formData.append('category', input.category);
  formData.append('format', input.format);
  formData.append('durationOrSize', input.durationOrSize);
  formData.append('client', input.client);
  formData.append('description', input.description);
  if (input.file) {
    formData.append('media', input.file);
  } else if (input.externalUrl) {
    formData.append('externalUrl', input.externalUrl);
  }

  const res = await fetch('/api/works', {
    method: 'POST',
    headers: {
      'x-studio-user': input.studioUsername.trim(),
    },
    body: formData,
  });
  const data = await parseJsonOrThrow<{ work: StudioWorkItem }>(res);
  return data.work;
}

export async function deleteStudioWork(
  workId: string,
  studioUsername: string
): Promise<void> {
  const res = await fetch(`/api/works/${encodeURIComponent(workId)}`, {
    method: 'DELETE',
    headers: {
      'x-studio-user': studioUsername.trim(),
    },
  });
  await parseJsonOrThrow<{ ok: boolean }>(res);
}

export async function fetchReviews(): Promise<RealReviewItem[]> {
  const res = await fetch('/api/reviews');
  const data = await parseJsonOrThrow<{ reviews: RealReviewItem[] }>(res);
  return data.reviews;
}

export async function submitReview(payload: {
  authorName: string;
  service: string;
  roleOrProject: string;
  rating: number;
  quote: string;
}): Promise<RealReviewItem> {
  const res = await fetch('/api/reviews', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  const data = await parseJsonOrThrow<{ review: RealReviewItem }>(res);
  return data.review;
}
