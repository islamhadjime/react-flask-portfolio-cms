


export type Project =  {
  id: string;
  title: string;
  description: string;
  descriptionEn: string;
  longDescription: string;
  longDescriptionRu: string;
  image: string;
  technologies: string[];
  demoUrl?: string;
  githubUrl?: string;
}

export const projects: Project[] = [
  {
    id: "neobank",
    title: "NeoBank",
    description: "Мобильное приложение с 3D-онбордингом и анимированным интерфейсом.",
    descriptionEn: "Mobile app with 3D onboarding and animated interface.",
    longDescription: "A completely reimagined banking experience with immersive 3D onboarding, smooth transition animations and intuitive UX. Developed with a focus on Gen-Z audience.",
    longDescriptionRu: "Полностью переосмысленный банковский опыт с иммерсивным 3D-онбордингом, плавными анимациями переходов и интуитивным UX. Разработано с фокусом на Gen-Z аудиторию.",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=600&h=400&fit=crop",
    technologies: ["React Native", "Three.js", "TypeScript", "Reanimated"],
    demoUrl: "https://example.com",
  },
  {
    id: "spacex-dashboard",
    title: "SpaceX-like Dashboard",
    description: "Дашборд для аналитики спутников с real-time визуализацией.",
    descriptionEn: "Dashboard for satellite analytics with real-time visualization.",
    longDescription: "Interactive dashboard for satellite monitoring with 3D orbit visualization, real-time telemetry charts and alert system.",
    longDescriptionRu: "Интерактивная панель управления для мониторинга спутников с 3D-визуализацией орбит, графиками телеметрии в реальном времени и системой оповещений.",
    image: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=600&h=400&fit=crop",
    technologies: ["Next.js", "D3.js", "WebSocket", "Three.js"],
    demoUrl: "https://example.com",
  },
  {
    id: "watch-configurator",
    title: "Luxury Watch Configurator",
    description: "3D-конфигуратор люксовых часов с фотореалистичным рендерингом.",
    descriptionEn: "3D configurator for luxury watches with photorealistic rendering.",
    longDescription: "Premium watch configurator with ray-traced rendering, material selection, straps and engraving options. AR try-on support.",
    longDescriptionRu: "Конфигуратор премиальных часов с ray-traced рендерингом, возможностью выбора материалов, ремешков и гравировки. Поддержка AR-примерки.",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=600&h=400&fit=crop",
    technologies: ["React", "Three.js", "GSAP", "WebXR"],
    githubUrl: "https://github.com",
  },
  {
    id: "ai-art",
    title: "AI Art Generator",
    description: "Генератор арта на Next.js с WebGL-визуализацией результатов.",
    descriptionEn: "Art generator on Next.js with WebGL visualization of results.",
    longDescription: "AI art generation platform with WebGL shaders for post-processing, community gallery and style system. Integration with Stable Diffusion API.",
    longDescriptionRu: "Платформа для генерации AI-арта с WebGL-шейдерами для пост-обработки, галереей работ сообщества и системой стилей. Интеграция с Stable Diffusion API.",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=400&fit=crop",
    technologies: ["Next.js", "WebGL", "Python", "Stable Diffusion"],
    demoUrl: "https://example.com",
    githubUrl: "https://github.com",
  },
];