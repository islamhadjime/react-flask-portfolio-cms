import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  adminCreateNews,
  adminFetchNews,
  adminUpdateNews,
  adminUploadNewsImage,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { toast } from "sonner";

const emptyForm = {
  titleRu: "",
  titleEn: "",
  excerptRu: "",
  excerptEn: "",
  contentRu: "",
  contentEn: "",
  image: "",
  published: true,
};

const AdminNewsEdit = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { data: items = [] } = useQuery({
    queryKey: ["admin-news"],
    queryFn: adminFetchNews,
    enabled: !isNew,
  });

  useEffect(() => {
    if (!isNew && items.length) {
      const item = items.find((x) => x.id === Number(id));
      if (item) {
        setForm({
          titleRu: item.titleRu,
          titleEn: item.titleEn,
          excerptRu: item.excerptRu,
          excerptEn: item.excerptEn,
          contentRu: item.contentRu,
          contentEn: item.contentEn,
          image: item.image || "",
          published: item.published,
        });
      }
    }
  }, [id, isNew, items]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = { ...form, image: form.image || undefined };
      if (isNew) {
        const created = await adminCreateNews(payload);
        if (imageFile) await adminUploadNewsImage(created.id, imageFile);
        return created;
      }
      const updated = await adminUpdateNews(Number(id), payload);
      if (imageFile) await adminUploadNewsImage(Number(id), imageFile);
      return updated;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-news"] });
      qc.invalidateQueries({ queryKey: ["news"] });
      toast.success("Новость сохранена");
      navigate("/admin/news");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="sm"><Link to="/admin/news">← Назад</Link></Button>
        <h1 className="text-2xl font-heading font-bold">{isNew ? "Новая новость" : "Редактировать новость"}</h1>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Заголовок (RU)</Label><Input value={form.titleRu} onChange={set("titleRu")} required /></div>
          <div><Label>Заголовок (EN)</Label><Input value={form.titleEn} onChange={set("titleEn")} required /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Краткое описание (RU)</Label><Textarea value={form.excerptRu} onChange={set("excerptRu")} required /></div>
          <div><Label>Краткое описание (EN)</Label><Textarea value={form.excerptEn} onChange={set("excerptEn")} required /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Текст (RU)</Label><Textarea value={form.contentRu} onChange={set("contentRu")} className="min-h-[160px]" required /></div>
          <div><Label>Текст (EN)</Label><Textarea value={form.contentEn} onChange={set("contentEn")} className="min-h-[160px]" required /></div>
        </div>
        <div><Label>URL изображения</Label><Input value={form.image} onChange={set("image")} /></div>
        <div><Label>Загрузить изображение</Label><Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} /></div>
        <div className="flex items-center gap-2">
          <Checkbox
            id="published"
            checked={form.published}
            onCheckedChange={(v) => setForm((f) => ({ ...f, published: !!v }))}
          />
          <Label htmlFor="published">Опубликовать</Label>
        </div>
        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminNewsEdit;
