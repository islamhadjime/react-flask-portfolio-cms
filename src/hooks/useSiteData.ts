import { useQuery } from "@tanstack/react-query";
import { projects as fallbackProjects } from "@/data/projects";
import { translations } from "@/data/translations";
import { fetchNews, fetchNewsItem, fetchProjects, fetchServices, fetchSettings, fetchStats, type HeroStatItem, type ServiceItem } from "@/lib/api";

const fallbackServices: ServiceItem[] = translations.ru.services.items.map((item, i) => ({
  id: i,
  titleRu: translations.ru.services.items[i].title,
  titleEn: translations.en.services.items[i]?.title || item.title,
  descriptionRu: item.description,
  descriptionEn: translations.en.services.items[i]?.description || item.description,
  icon: ["Globe", "Smartphone", "Cpu"][i] || "Globe",
  gradient: [
    "from-cyan-500/20 to-blue-500/20",
    "from-blue-500/20 to-indigo-500/20",
    "from-green-500/20 to-emerald-500/20",
  ][i] || "from-purple-500/20 to-pink-500/20",
  sortOrder: i,
}));

const fallbackStats: HeroStatItem[] = translations.ru.hero.stats.map((stat, i) => ({
  id: i,
  value: stat.value,
  labelRu: stat.label,
  labelEn: translations.en.hero.stats[i]?.label || stat.label,
  sortOrder: i,
}));

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    placeholderData: fallbackProjects,
    staleTime: 60_000,
    retry: 1,
  });
}

export function useNews() {
  return useQuery({
    queryKey: ["news"],
    queryFn: fetchNews,
    placeholderData: [],
    staleTime: 60_000,
    retry: 1,
  });
}

export function useNewsItem(id: number) {
  return useQuery({
    queryKey: ["news", id],
    queryFn: () => fetchNewsItem(id),
    enabled: id > 0,
    staleTime: 60_000,
    retry: 1,
  });
}

export function useServices() {
  return useQuery({
    queryKey: ["services"],
    queryFn: fetchServices,
    placeholderData: fallbackServices,
    staleTime: 60_000,
    retry: 1,
  });
}

export function useStats() {
  return useQuery({
    queryKey: ["stats"],
    queryFn: fetchStats,
    placeholderData: fallbackStats,
    staleTime: 60_000,
    retry: 1,
  });
}

export function useSiteSettings() {
  return useQuery({
    queryKey: ["settings"],
    queryFn: fetchSettings,
    staleTime: 60_000,
    retry: 1,
  });
}
