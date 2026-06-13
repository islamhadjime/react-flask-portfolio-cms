import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { adminStats } from "@/lib/api";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const AdminDashboard = () => {
  const { data } = useQuery({ queryKey: ["admin-summary"], queryFn: adminStats });

  return (
    <div>
      <h1 className="text-2xl font-heading font-bold mb-6">Панель управления</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Услуг</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-primary">{data?.servicesCount ?? "—"}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Проектов</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-primary">{data?.projectsCount ?? "—"}</p></CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-sm text-muted-foreground">Новостей</CardTitle></CardHeader>
          <CardContent><p className="text-3xl font-bold text-primary">{data?.newsCount ?? "—"}</p></CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-sm text-muted-foreground flex items-center gap-2">
              Заявок
              {(data?.unreadApplicationsCount ?? 0) > 0 && (
                <Badge variant="destructive">{data?.unreadApplicationsCount} новых</Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent><p className="text-3xl font-bold text-primary">{data?.applicationsCount ?? "—"}</p></CardContent>
        </Card>
      </div>
      <div className="flex flex-wrap gap-3">
        <Button asChild><Link to="/admin/services/new">+ Услуга</Link></Button>
        <Button asChild variant="secondary"><Link to="/admin/stats/new">+ Показатель</Link></Button>
        <Button asChild variant="secondary"><Link to="/admin/projects/new">+ Проект</Link></Button>
        <Button asChild variant="secondary"><Link to="/admin/news/new">+ Новость</Link></Button>
        <Button asChild variant="outline"><Link to="/admin/applications">Заявки</Link></Button>
        <Button asChild variant="outline"><Link to="/admin/settings">Настройки</Link></Button>
      </div>
    </div>
  );
};

export default AdminDashboard;
