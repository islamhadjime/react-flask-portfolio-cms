import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminCreateService, adminFetchServices, adminUpdateService } from "@/lib/api";
import { getServiceIcon } from "@/lib/serviceIcons";
import { IconPicker, GradientPicker } from "@/components/admin/IconPicker";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const emptyForm = {
  titleRu: "",
  titleEn: "",
  descriptionRu: "",
  descriptionEn: "",
  icon: "Globe",
  gradient: "from-cyan-500/20 to-blue-500/20",
  sortOrder: "0",
};

const AdminServiceEdit = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState(emptyForm);

  const { data: services = [] } = useQuery({
    queryKey: ["admin-services"],
    queryFn: adminFetchServices,
    enabled: !isNew,
  });

  useEffect(() => {
    if (!isNew && services.length) {
      const s = services.find((x) => x.id === Number(id));
      if (s) {
        setForm({
          titleRu: s.titleRu,
          titleEn: s.titleEn,
          descriptionRu: s.descriptionRu,
          descriptionEn: s.descriptionEn,
          icon: s.icon,
          gradient: s.gradient,
          sortOrder: String(s.sortOrder),
        });
      }
    }
  }, [id, isNew, services]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        titleRu: form.titleRu,
        titleEn: form.titleEn,
        descriptionRu: form.descriptionRu,
        descriptionEn: form.descriptionEn,
        icon: form.icon,
        gradient: form.gradient,
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (isNew) return adminCreateService(payload);
      return adminUpdateService(Number(id), payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      qc.invalidateQueries({ queryKey: ["services"] });
      toast.success("Услуга сохранена");
      navigate("/admin/services");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const PreviewIcon = getServiceIcon(form.icon);

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="sm"><Link to="/admin/services">← Назад</Link></Button>
        <h1 className="text-2xl font-heading font-bold">{isNew ? "Новая услуга" : "Редактировать услугу"}</h1>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Название (RU)</Label><Input value={form.titleRu} onChange={set("titleRu")} required /></div>
          <div><Label>Название (EN)</Label><Input value={form.titleEn} onChange={set("titleEn")} required /></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div><Label>Описание (RU)</Label><Textarea value={form.descriptionRu} onChange={set("descriptionRu")} required /></div>
          <div><Label>Описание (EN)</Label><Textarea value={form.descriptionEn} onChange={set("descriptionEn")} required /></div>
        </div>

        <div>
          <Label className="mb-3 block">Иконка</Label>
          <IconPicker value={form.icon} onChange={(icon) => setForm((f) => ({ ...f, icon }))} />
          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <PreviewIcon size={18} className="text-primary" />
            Выбрано: {form.icon}
          </div>
        </div>

        <div>
          <Label className="mb-3 block">Цвет карточки (градиент)</Label>
          <GradientPicker value={form.gradient} onChange={(gradient) => setForm((f) => ({ ...f, gradient }))} />
        </div>

        <div><Label>Порядок сортировки</Label><Input type="number" value={form.sortOrder} onChange={set("sortOrder")} /></div>

        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminServiceEdit;
