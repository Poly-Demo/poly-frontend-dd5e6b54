export interface AppConfig {
  title: string;
}

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:3000';

export async function getTitle(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/title`);
  if (!res.ok) throw new Error('Failed to fetch title');
  const data = (await res.json()) as AppConfig;
  return data.title;
}
