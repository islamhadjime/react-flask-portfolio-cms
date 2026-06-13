import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminCreateStat, adminFetchStats, adminUpdateStat } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const emptyForm = {
  value: "",
  labelRu: "",
  labelEn: "",
  sortOrder: "0",
};

const AdminStatEdit = () => {
  const { id } = useParams();
  const isNew = !id || id === "new";
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [form, setForm] = useState(emptyForm);

  const { data: stats = [] } = useQuery({
    queryKey: ["admin-hero-stats"],
    queryFn: adminFetchStats,
    enabled: !isNew,
  });

  useEffect(() => {
    if (!isNew && stats.length) {
      const s = stats.find((x) => x.id === Number(id));
      if (s) {
        setForm({
          value: s.value,
          labelRu: s.labelRu,
          labelEn: s.labelEn,
          sortOrder: String(s.sortOrder),
        });
      }
    }
  }, [id, isNew, stats]);

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        value: form.value,
        labelRu: form.labelRu,
        labelEn: form.labelEn,
        sortOrder: Number(form.sortOrder) || 0,
      };
      if (isNew) return adminCreateStat(payload);
      return adminUpdateStat(Number(id), payload);
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-hero-stats"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
      toast.success("Показатель сохранён");
      navigate("/admin/stats");
    },
    onError: (e: Error) => toast.error(e.message),
  });

  const set = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="max-w-lg">
      <div className="flex items-center gap-4 mb-6">
        <Button asChild variant="ghost" size="sm"><Link to="/admin/stats">← Назад</Link></Button>
        <h1 className="text-2xl font-heading font-bold">
          {isNew ? "Новый показатель" : "Редактировать показатель"}
        </h1>
      </div>

      <div className="mb-6 p-6 rounded-xl border border-border bg-card/50 text-center">
        <div className="text-3xl font-bold text-primary">{form.value || "—"}</div>
        <div className="text-xs text-muted-foreground mt-1">{form.labelRu || "подпись"}</div>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); saveMutation.mutate(); }} className="space-y-4">
        <div>
          <Label>Значение (5+, 50+, 24/7…)</Label>
          <Input value={form.value} onChange={set("value")} placeholder="5+" required />
        </div>
        <div>
          <Label>Подпись (RU)</Label>
          <Input value={form.labelRu} onChange={set("labelRu")} placeholder="лет опыта" required />
        </div>
        <div>
          <Label>Подпись (EN)</Label>
          <Input value={form.labelEn} onChange={set("labelEn")} placeholder="years of experience" required />
        </div>
        <div>
          <Label>Порядок</Label>
          <Input type="number" value={form.sortOrder} onChange={set("sortOrder")} />
        </div>
        <Button type="submit" disabled={saveMutation.isPending}>
          {saveMutation.isPending ? "Сохранение..." : "Сохранить"}
        </Button>
      </form>
    </div>
  );
};

export default AdminStatEdit;
