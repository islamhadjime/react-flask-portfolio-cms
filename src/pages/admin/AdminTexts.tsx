import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminFetchTranslations, adminUpdateTranslationSection } from "@/lib/api";
import type { Language, Translations } from "@/data/translations";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

type Section = keyof Translations;

const sections: { id: Section; label: string }[] = [
  { id: "hero", label: "Hero" },
  { id: "services", label: "Услуги" },
  { id: "projects", label: "Проекты" },
  { id: "news", label: "Новости" },
  { id: "contact", label: "Контакты" },
  { id: "nav", label: "Навигация" },
];

const AdminTexts = () => {
  const qc = useQueryClient();
  const [lang, setLang] = useState<Language>("ru");
  const [section, setSection] = useState<Section>("hero");
  const [content, setContent] = useState<Record<string, unknown>>({});

  const { data: translations } = useQuery({
    queryKey: ["admin-translations"],
    queryFn: adminFetchTranslations,
  });

  useEffect(() => {
    if (translations?.[lang]?.[section]) {
      setContent(translations[lang][section] as Record<string, unknown>);
    }
  }, [translations, lang, section]);

  const saveMutation = useMutation({
    mutationFn: () => adminUpdateTranslationSection(lang, section, content),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-translations"] });
      qc.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Тексты сохранены");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const setField = (key: string, value: string) =>
    setContent((c) => ({ ...c, [key]: value }));

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-heading font-bold mb-6">Тексты сайта</h1>

      <Tabs value={lang} onValueChange={(v) => setLang(v as Language)} className="mb-4">
        <TabsList>
          <TabsTrigger value="ru">Русский</TabsTrigger>
          <TabsTrigger value="en">English</TabsTrigger>
        </TabsList>
      </Tabs>

      <Tabs value={section} onValueChange={(v) => setSection(v as Section)} className="mb-6">
        <TabsList className="flex-wrap h-auto">
          {sections.map((s) => (
            <TabsTrigger key={s.id} value={s.id}>{s.label}</TabsTrigger>
          ))}
        </TabsList>
      </Tabs>

      <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
        {section === "hero" && (
          <>
            <div><Label>Pretitle</Label><Input value={(content.pretitle as string) || ""} onChange={(e) => setField("pretitle", e.target.value)} /></div>
            <div><Label>Brand Name</Label><Input value={(content.brandName as string) || ""} onChange={(e) => setField("brandName", e.target.value)} /></div>
            <div><Label>Title Line 1</Label><Input value={(content.titleLine1 as string) || ""} onChange={(e) => setField("titleLine1", e.target.value)} /></div>
            <div><Label>Title Line 2</Label><Input value={(content.titleLine2 as string) || ""} onChange={(e) => setField("titleLine2", e.target.value)} /></div>
            <div><Label>Description</Label><Textarea value={(content.description as string) || ""} onChange={(e) => setField("description", e.target.value)} /></div>
            <p className="text-sm text-muted-foreground">
              Показатели «5+», «50+», «24/7» редактируются в разделе{" "}
              <a href="/admin/stats" className="text-primary hover:underline">Показатели</a>.
            </p>
          </>
        )}

        {section === "services" && (
          <>
            <p className="text-sm text-muted-foreground mb-4">
              Карточки услуг редактируются в разделе{" "}
              <a href="/admin/services" className="text-primary hover:underline">Услуги</a>.
              Здесь — только заголовки секции.
            </p>
            <div><Label>Pretitle</Label><Input value={(content.pretitle as string) || ""} onChange={(e) => setField("pretitle", e.target.value)} /></div>
            <div><Label>Title</Label><Input value={(content.title as string) || ""} onChange={(e) => setField("title", e.target.value)} /></div>
            <div><Label>Subtitle</Label><Textarea value={(content.subtitle as string) || ""} onChange={(e) => setField("subtitle", e.target.value)} /></div>
            <div><Label>Bottom Text</Label><Textarea value={(content.bottomText as string) || ""} onChange={(e) => setField("bottomText", e.target.value)} /></div>
          </>
        )}

        {(section === "projects" || section === "news") && (
          <>
            <div><Label>Pretitle</Label><Input value={(content.pretitle as string) || ""} onChange={(e) => setField("pretitle", e.target.value)} /></div>
            <div><Label>Title</Label><Input value={(content.title as string) || ""} onChange={(e) => setField("title", e.target.value)} /></div>
          </>
        )}

        {section === "contact" && (
          <>
            <div><Label>Pretitle</Label><Input value={(content.pretitle as string) || ""} onChange={(e) => setField("pretitle", e.target.value)} /></div>
            <div><Label>Title</Label><Input value={(content.title as string) || ""} onChange={(e) => setField("title", e.target.value)} /></div>
            <div><Label>Note</Label><Textarea value={(content.note as string) || ""} onChange={(e) => setField("note", e.target.value)} /></div>
          </>
        )}

        {section === "nav" && (
          <>
            <div><Label>Services</Label><Input value={(content.services as string) || ""} onChange={(e) => setField("services", e.target.value)} /></div>
            <div><Label>Projects</Label><Input value={(content.projects as string) || ""} onChange={(e) => setField("projects", e.target.value)} /></div>
            <div><Label>News</Label><Input value={(content.news as string) || ""} onChange={(e) => setField("news", e.target.value)} /></div>
            <div><Label>Contact</Label><Input value={(content.contact as string) || ""} onChange={(e) => setField("contact", e.target.value)} /></div>
          </>
        )}

        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminTexts;
