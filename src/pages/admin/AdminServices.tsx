import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { adminDeleteService, adminFetchServices } from "@/lib/api";
import { getServiceIcon } from "@/lib/serviceIcons";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";

const AdminServices = () => {
  const qc = useQueryClient();
  const { data: services = [], isLoading } = useQuery({
    queryKey: ["admin-services"],
    queryFn: adminFetchServices,
  });

  const deleteMutation = useMutation({
    mutationFn: adminDeleteService,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["admin-services"] });
      qc.invalidateQueries({ queryKey: ["services"] });
      toast.success("Услуга удалена");
    },
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-heading font-bold">Услуги</h1>
        <Button asChild><Link to="/admin/services/new">+ Добавить</Link></Button>
      </div>
      {isLoading ? (
        <p className="text-muted-foreground">Загрузка...</p>
      ) : (
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Иконка</TableHead>
              <TableHead>Название (RU)</TableHead>
              <TableHead>Название (EN)</TableHead>
              <TableHead className="text-right">Действия</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {services.map((s) => {
              const Icon = getServiceIcon(s.icon);
              return (
                <TableRow key={s.id}>
                  <TableCell><Icon size={20} className="text-primary" /></TableCell>
                  <TableCell>{s.titleRu}</TableCell>
                  <TableCell className="text-muted-foreground">{s.titleEn}</TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button asChild size="sm" variant="outline">
                      <Link to={`/admin/services/${s.id}`}>Изменить</Link>
                    </Button>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        if (confirm("Удалить услугу?")) deleteMutation.mutate(s.id);
                      }}
                    >
                      Удалить
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      )}
    </div>
  );
};

export default AdminServices;
