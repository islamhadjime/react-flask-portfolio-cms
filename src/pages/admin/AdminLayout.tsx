import { Navigate, Outlet, NavLink, Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { to: "/admin", label: "Панель", end: true },
  { to: "/admin/services", label: "Услуги" },
  { to: "/admin/stats", label: "Показатели" },
  { to: "/admin/projects", label: "Проекты" },
  { to: "/admin/news", label: "Новости" },
  { to: "/admin/applications", label: "Заявки" },
  { to: "/admin/settings", label: "Логотип и контакты" },
  { to: "/admin/texts", label: "Тексты" },
];

const AdminLayout = () => {
  const { authenticated, loading, logout } = useAuth();

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center bg-background">Загрузка...</div>;
  }

  if (!authenticated) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <aside className="w-56 border-r border-border p-4 flex flex-col gap-2 shrink-0">
        <div className="font-heading font-bold text-lg mb-4 px-2">Digital Studio Admin</div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              cn(
                "px-3 py-2 rounded-md text-sm transition-colors block",
                isActive
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted"
              )
            }
          >
            {link.label}
          </NavLink>
        ))}
        <div className="mt-auto pt-4 flex flex-col gap-2">
          <Link to="/" className="text-sm text-muted-foreground hover:text-primary px-3">
            ← На сайт
          </Link>
          <Button variant="outline" size="sm" onClick={() => logout()}>
            Выйти
          </Button>
        </div>
      </aside>
      <main className="flex-1 p-8 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
