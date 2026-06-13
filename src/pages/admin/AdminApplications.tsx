import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { adminDeleteApplication, adminFetchApplications, adminMarkApplicationRead } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const formatDate = (iso: string | null) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("ru-RU", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const AdminApplications = () => {
  const qc = useQueryClient();
  const { data: items = [], isLoading } = useQuery({
    queryKey: ["admin-applications"],
    queryFn: adminFetchApplications,
    refetchInterval: 30_000,
  });

  const markRead = useMutation({
    mutationFn: ({ id, isRead }: { id: number; isRead: boolean }) =>
      adminMarkApplicationRead(id, isRead),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-applications"] });
      qc.invalidateQueries({ queryKey: ["admin-summary"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: adminDeleteApplication,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-applications"] });
      qc.invalidateQueries({ queryKey: ["admin-summary"] });
      toast.success("Заявка удалена");
    },
  });

  const unread = items.filter((a) => !a.isRead).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-heading font-bold">Заявки</h1>
          {unread > 0 && (
            <p className="text-sm text-primary mt-1">{unread} новых заявок</p>
          )}
        </div>
      </div>

      {isLoading ? (
        <p className="text-muted-foreground">Загрузка...</p>
      ) : items.length === 0 ? (
        <p className="text-muted-foreground">Заявок пока нет</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-5 ${item.isRead ? "border-border bg-card/30" : "border-primary/30 bg-primary/5"}`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold">{item.name}</span>
                    {!item.isRead && <Badge>Новая</Badge>}
                  </div>
                  <a href={`mailto:${item.email}`} className="text-sm text-primary hover:underline">
                    {item.email}
                  </a>
                </div>
                <span className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</span>
              </div>
              <p className="text-sm text-muted-foreground whitespace-pre-wrap mb-4">{item.message}</p>
              <div className="flex gap-2">
                {!item.isRead ? (
                  <Button size="sm" variant="outline" onClick={() => markRead.mutate({ id: item.id, isRead: true })}>
                    Отметить прочитанной
                  </Button>
                ) : (
                  <Button size="sm" variant="ghost" onClick={() => markRead.mutate({ id: item.id, isRead: false })}>
                    Вернуть в новые
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="destructive"
                  onClick={() => {
                    if (confirm("Удалить заявку?")) deleteMutation.mutate(item.id);
                  }}
                >
                  Удалить
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminApplications;
