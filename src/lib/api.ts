import type { Project } from "@/data/projects";
import type { Language, Translations } from "@/data/translations";

const API_BASE = "/api";

async function fetchJson<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: "include",
    ...init,
    headers: {
      ...(init?.body instanceof FormData ? {} : { "Content-Type": "application/json" }),
      ...init?.headers,
    },
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `API error: ${res.status}`);
  }
  return res.json();
}

export interface SiteSettings {
  logoUrl: string | null;
  logoText: string;
  telegramUrl: string;
  telegramHandle: string;
  githubUrl: string;
  footerTextRu: string;
  footerTextEn: string;
  translations: Partial<Record<Language, Partial<Translations>>>;
}

export interface NewsItem {
  id: number;
  titleRu: string;
  titleEn: string;
  excerptRu: string;
  excerptEn: string;
  contentRu: string;
  contentEn: string;
  image: string | null;
  published: boolean;
  createdAt: string | null;
}

export interface ServiceItem {
  id: number;
  titleRu: string;
  titleEn: string;
  descriptionRu: string;
  descriptionEn: string;
  icon: string;
  gradient: string;
  sortOrder: number;
}

export interface HeroStatItem {
  id: number;
  value: string;
  labelRu: string;
  labelEn: string;
  sortOrder: number;
}

export interface ApplicationItem {
  id: number;
  name: string;
  email: string;
  message: string;
  isRead: boolean;
  createdAt: string | null;
}

// Public API
export const fetchProjects = () => fetchJson<Project[]>("/projects");
export const fetchNews = () => fetchJson<NewsItem[]>("/news");
export const fetchNewsItem = (id: number) => fetchJson<NewsItem>(`/news/${id}`);
export const fetchServices = () => fetchJson<ServiceItem[]>("/services");
export const fetchStats = () => fetchJson<HeroStatItem[]>("/stats");
export const fetchSettings = () => fetchJson<SiteSettings>("/settings");

export const submitContact = (data: { name: string; email: string; message: string }) =>
  fetch(`${API_BASE}/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

// Admin API
export const adminLogin = (username: string, password: string) =>
  fetchJson<{ ok: boolean; username: string }>("/admin/login", {
    method: "POST",
    body: JSON.stringify({ username, password }),
  });

export const adminLogout = () =>
  fetchJson<{ ok: boolean }>("/admin/logout", { method: "POST" });

export const adminMe = () =>
  fetchJson<{ authenticated: boolean; username?: string }>("/admin/me");

export const adminStats = () =>
  fetchJson<{
    projectsCount: number;
    newsCount: number;
    servicesCount: number;
    statsCount: number;
    applicationsCount: number;
    unreadApplicationsCount: number;
  }>("/admin/summary");

export const adminFetchProjects = () => fetchJson<Project[]>("/admin/projects");
export const adminCreateProject = (data: Partial<Project> & { sortOrder?: number }) =>
  fetchJson<Project>("/admin/projects", { method: "POST", body: JSON.stringify(data) });
export const adminUpdateProject = (id: string, data: Partial<Project> & { sortOrder?: number }) =>
  fetchJson<Project>(`/admin/projects/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const adminDeleteProject = (id: string) =>
  fetchJson<{ ok: boolean }>(`/admin/projects/${id}`, { method: "DELETE" });
export const adminUploadProjectImage = (id: string, file: File) => {
  const form = new FormData();
  form.append("image", file);
  return fetchJson<Project>(`/admin/projects/${id}/image`, { method: "POST", body: form });
};

export const adminFetchNews = () => fetchJson<NewsItem[]>("/admin/news");
export const adminCreateNews = (data: Partial<NewsItem>) =>
  fetchJson<NewsItem>("/admin/news", { method: "POST", body: JSON.stringify(data) });
export const adminUpdateNews = (id: number, data: Partial<NewsItem>) =>
  fetchJson<NewsItem>(`/admin/news/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const adminDeleteNews = (id: number) =>
  fetchJson<{ ok: boolean }>(`/admin/news/${id}`, { method: "DELETE" });
export const adminUploadNewsImage = (id: number, file: File) => {
  const form = new FormData();
  form.append("image", file);
  return fetchJson<NewsItem>(`/admin/news/${id}/image`, { method: "POST", body: form });
};

export const adminFetchSettings = () => fetchJson<SiteSettings>("/admin/settings");
export const adminUpdateSettings = (data: Partial<SiteSettings>) =>
  fetchJson<SiteSettings>("/admin/settings", { method: "PUT", body: JSON.stringify(data) });
export const adminUploadLogo = (file: File) => {
  const form = new FormData();
  form.append("logo", file);
  return fetchJson<SiteSettings>("/admin/settings/logo", { method: "POST", body: form });
};

export const adminFetchTranslations = () =>
  fetchJson<Record<Language, Translations>>("/admin/translations");
export const adminUpdateTranslationSection = (
  lang: Language,
  section: keyof Translations,
  content: unknown
) =>
  fetchJson<Record<Language, Translations>>(`/admin/translations/${lang}/${section}`, {
    method: "PUT",
    body: JSON.stringify({ content }),
  });

export const adminFetchServices = () => fetchJson<ServiceItem[]>("/admin/services");
export const adminCreateService = (data: Partial<ServiceItem>) =>
  fetchJson<ServiceItem>("/admin/services", { method: "POST", body: JSON.stringify(data) });
export const adminUpdateService = (id: number, data: Partial<ServiceItem>) =>
  fetchJson<ServiceItem>(`/admin/services/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const adminDeleteService = (id: number) =>
  fetchJson<{ ok: boolean }>(`/admin/services/${id}`, { method: "DELETE" });

export const adminFetchStats = () => fetchJson<HeroStatItem[]>("/admin/hero-stats");
export const adminCreateStat = (data: Partial<HeroStatItem>) =>
  fetchJson<HeroStatItem>("/admin/hero-stats", { method: "POST", body: JSON.stringify(data) });
export const adminUpdateStat = (id: number, data: Partial<HeroStatItem>) =>
  fetchJson<HeroStatItem>(`/admin/hero-stats/${id}`, { method: "PUT", body: JSON.stringify(data) });
export const adminDeleteStat = (id: number) =>
  fetchJson<{ ok: boolean }>(`/admin/hero-stats/${id}`, { method: "DELETE" });

export const adminFetchApplications = () => fetchJson<ApplicationItem[]>("/admin/applications");
export const adminMarkApplicationRead = (id: number, isRead: boolean) =>
  fetchJson<ApplicationItem>(`/admin/applications/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ isRead }),
  });
export const adminDeleteApplication = (id: number) =>
  fetchJson<{ ok: boolean }>(`/admin/applications/${id}`, { method: "DELETE" });

export function resolveMediaUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  if (url.startsWith("http") || url.startsWith("//")) return url;
  return url;
}
