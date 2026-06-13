import { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminFetchSettings, adminUpdateSettings, adminUploadLogo, resolveMediaUrl } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const AdminSettings = () => {
  const qc = useQueryClient();
  const { data } = useQuery({ queryKey: ["admin-settings"], queryFn: adminFetchSettings });
  const [form, setForm] = useState({
    logoText: "",
    logoUrl: "",
    telegramUrl: "",
    telegramHandle: "",
    githubUrl: "",
    footerTextRu: "",
    footerTextEn: "",
  });
  const [logoFile, setLogoFile] = useState<File | null>(null);

  useEffect(() => {
    if (data) {
      setForm({
        logoText: data.logoText || "",
        logoUrl: data.logoUrl || "",
        telegramUrl: data.telegramUrl || "",
        telegramHandle: data.telegramHandle || "",
        githubUrl: data.githubUrl || "",
        footerTextRu: data.footerTextRu || "",
        footerTextEn: data.footerTextEn || "",
      });
    }
  }, [data]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      await adminUpdateSettings(form);
      if (logoFile) await adminUploadLogo(logoFile);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-settings"] });
      qc.invalidateQueries({ queryKey: ["settings"] });
      toast.success("Настройки сохранены");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const logoPreview = resolveMediaUrl(form.logoUrl);

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-heading font-bold mb-6">Логотип и контакты</h1>
      <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
        <div><Label>Текст логотипа</Label><Input value={form.logoText} onChange={set("logoText")} /></div>
        <div><Label>URL логотипа</Label><Input value={form.logoUrl} onChange={set("logoUrl")} placeholder="https://..." /></div>
        <div><Label>Загрузить логотип</Label><Input type="file" accept="image/*" onChange={(e) => setLogoFile(e.target.files?.[0] || null)} /></div>
        {logoPreview && <img src={logoPreview} alt="Logo" className="h-12 object-contain" />}
        <div><Label>Telegram URL</Label><Input value={form.telegramUrl} onChange={set("telegramUrl")} /></div>
        <div><Label>Telegram @handle</Label><Input value={form.telegramHandle} onChange={set("telegramHandle")} /></div>
        <div><Label>GitHub URL</Label><Input value={form.githubUrl} onChange={set("githubUrl")} /></div>
        <div><Label>Футер (RU)</Label><Input value={form.footerTextRu} onChange={set("footerTextRu")} /></div>
        <div><Label>Футер (EN)</Label><Input value={form.footerTextEn} onChange={set("footerTextEn")} /></div>
        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminSettings;
