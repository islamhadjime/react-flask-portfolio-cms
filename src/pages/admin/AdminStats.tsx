import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { adminDeleteStat, adminFetchStats } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const AdminStats = () => {
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({
    queryKey: ["admin-hero-stats"],
    queryFn: adminFetchStats,
  });
  const stats = Array.isArray(data) ? data : [];

  const deleteMutation = useMutation({
    mutationFn: adminDeleteStat,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-hero-stats"] });
      qc.invalidateQueries({ queryKey: ["stats"] });
      toast.success("Показатель удалён");
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-2xl font-heading font-bold">Показатели Hero</h1>
        <Button asChild><Link to="/admin/stats/new">+ Добавить</Link></Button>
      </div>
      <p className="text-sm text-muted-foreground mb-6">
        Блок «5+ лет опыта», «50+ проектов», «24/7 поддержка» на главном экране
      </p>

      {isLoading ? (
        <p className="text-muted-foreground">Загрузка...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Значение</TableHead>
              <TableHead>Подпись (RU)</TableHead>
              <TableHead>Подпись (EN)</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {stats.map((s) => (
              <TableRow key={s.id}>
                <TableCell className="font-bold text-primary text-lg">{s.value}</TableCell>
                <TableCell>{s.labelRu}</TableCell>
                <TableCell className="text-muted-foreground">{s.labelEn}</TableCell>
                <TableCell className="text-right space-x-2">
                  <Button asChild size="sm" variant="outline">
                    <Link to={`/admin/stats/${s.id}`}>Изменить</Link>
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => {
                      if (confirm("Удалить показатель?")) deleteMutation.mutate(s.id);
                    }}
                  >
                    Удалить
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default AdminStats;
