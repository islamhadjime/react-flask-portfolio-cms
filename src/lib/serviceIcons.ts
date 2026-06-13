import {
  BarChart,
  Bot,
  Cloud,
  Code,
  Cpu,
  Database,
  Globe,
  Layers,
  Monitor,
  Palette,
  PenTool,
  Rocket,
  Settings,
  Shield,
  Smartphone,
  Zap,
  type LucideIcon,
} from "lucide-react";

export const SERVICE_ICONS: { name: string; label: string; Icon: LucideIcon }[] = [
  { name: "Globe", label: "Веб", Icon: Globe },
  { name: "Smartphone", label: "Мобайл", Icon: Smartphone },
  { name: "Cpu", label: "AI / Tech", Icon: Cpu },
  { name: "Code", label: "Код", Icon: Code },
  { name: "Palette", label: "Дизайн", Icon: Palette },
  { name: "Rocket", label: "Запуск", Icon: Rocket },
  { name: "Shield", label: "Безопасность", Icon: Shield },
  { name: "Zap", label: "Скорость", Icon: Zap },
  { name: "Layers", label: "Слои", Icon: Layers },
  { name: "Database", label: "Данные", Icon: Database },
  { name: "Cloud", label: "Облако", Icon: Cloud },
  { name: "Bot", label: "Бот", Icon: Bot },
  { name: "Monitor", label: "Экран", Icon: Monitor },
  { name: "PenTool", label: "UI/UX", Icon: PenTool },
  { name: "Settings", label: "Настройки", Icon: Settings },
  { name: "BarChart", label: "Аналитика", Icon: BarChart },
];

export const SERVICE_GRADIENTS = [
  { id: "from-cyan-500/20 to-blue-500/20", label: "Голубой" },
  { id: "from-blue-500/20 to-indigo-500/20", label: "Синий" },
  { id: "from-green-500/20 to-emerald-500/20", label: "Зелёный" },
  { id: "from-purple-500/20 to-pink-500/20", label: "Фиолетовый" },
  { id: "from-orange-500/20 to-red-500/20", label: "Оранжевый" },
  { id: "from-yellow-500/20 to-amber-500/20", label: "Жёлтый" },
];

const iconMap = Object.fromEntries(SERVICE_ICONS.map((i) => [i.name, i.Icon]));

export function getServiceIcon(name: string): LucideIcon {
  return iconMap[name] || Globe;
}
