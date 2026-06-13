import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  adminCreateProject,
  adminFetchProjects,
  adminUpdateProject,
  adminUploadProjectImage,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const emptyForm = {
  title: "",
  description: "",
  descriptionEn: "",
  longDescription: "",
  longDescriptionRu: "",
  image: "",
  technologies: "",
  demoUrl: "",
  githubUrl: "",
  sortOrder: "0",
};

const AdminProjectEdit = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState(emptyForm);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const { data: projects = [] } = useQuery({
    queryKey: ["admin-projects"],
    queryFn: adminFetchProjects,
    enabled: !isNew,
  });

  useEffect(() => {
    if (!isNew && projects.length) {
      const p = projects.find((x) => x.id === id);
      if (p) {
        setForm({
          title: p.title,
          description: p.description,
          descriptionEn: p.descriptionEn,
          longDescription: p.longDescription,
          longDescriptionRu: p.longDescriptionRu,
          image: p.image,
          technologies: p.technologies.join(", "),
          demoUrl: p.demoUrl || "",
          githubUrl: p.githubUrl || "",
          sortOrder: "0",
        });
      }
    }
  }, [id, isNew, projects]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        title: form.title,
        description: form.description,
        descriptionEn: form.descriptionEn,
        longDescription: form.longDescription,
        longDescriptionRu: form.longDescriptionRu,
        image: form.image,
        technologies: form.technologies.split(",").map((t) => t.trim()).filter(Boolean),
        demoUrl: form.demoUrl || undefined,
        githubUrl: form.githubUrl || undefined,
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (isNew) {
        const created = await adminCreateProject(payload);
        if (imageFile) await adminUploadProjectImage(created.id, imageFile);
        return created;
      }
      const updated = await adminUpdateProject(id!, payload);
      if (imageFile) await adminUploadProjectImage(id!, imageFile);
      return updated;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-projects"] });
      qc.invalidateQueries({ queryKey: ["projects"] });
      toast.success("Проект сохранён");
      navigate("/admin/projects");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="sm"><Link to="/admin/projects">← Назад</Link></Button>
        <h1 className="text-2xl font-heading font-bold">{isNew ? "Новый проект" : "Редактировать проект"}</h1>
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }}
        className="space-y-4"
      >
        <div><Label>Название</Label><Input value={form.title} onChange={set("title")} required /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Описание (RU)</Label><Textarea value={form.description} onChange={set("description")} required /></div>
          <div><Label>Описание (EN)</Label><Textarea value={form.descriptionEn} onChange={set("descriptionEn")} required /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Полное описание (RU)</Label><Textarea value={form.longDescriptionRu} onChange={set("longDescriptionRu")} required /></div>
          <div><Label>Полное описание (EN)</Label><Textarea value={form.longDescription} onChange={set("longDescription")} required /></div>
        </div>
        <div><Label>Технологии (через запятую)</Label><Input value={form.technologies} onChange={set("technologies")} /></div>
        <div><Label>URL изображения</Label><Input value={form.image} onChange={set("image")} placeholder="https://..." /></div>
        <div><Label>Загрузить изображение</Label><Input type="file" accept="image/*" onChange={(e) => setImageFile(e.target.files?.[0] || null)} /></div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Demo URL</Label><Input value={form.demoUrl} onChange={set("demoUrl")} /></div>
          <div><Label>GitHub URL</Label><Input value={form.githubUrl} onChange={set("githubUrl")} /></div>
        </div>
        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminProjectEdit;
