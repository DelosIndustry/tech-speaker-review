import { Link, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, Bookmark, Archive, Settings, Sparkles, LogOut, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { useAuthStore } from "@/store/authStore";

const navItems = [
  { icon: BookOpen, label: "내 브리핑", href: "/dashboard" },
  { icon: Bookmark, label: "북마크", href: "/dashboard/bookmarks" },
  { icon: Archive, label: "보관함", href: "/dashboard/archive" },
  { icon: Settings, label: "설정", href: "/settings" },
];

export function DashboardSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  const usagePercentage = user ? (user.paperCount / user.monthlyLimit) * 100 : 0;

  return (
    <aside className="flex h-screen w-64 flex-col border-r border-border bg-sidebar">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-sidebar-border px-6">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
            <Sparkles className="h-4 w-4 text-primary-foreground" />
          </div>
          <span className="text-lg font-bold">Tech-Speaker</span>
        </Link>
      </div>

      {/* User Profile */}
      <div className="border-b border-sidebar-border p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-sm font-medium text-primary-foreground">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.name || '사용자'}</p>
            <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
          </div>
        </div>
        {user?.plan && (
          <div className="mt-3">
            <span className={cn(
              "inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium",
              user.plan === 'pro' 
                ? "bg-primary/10 text-primary" 
                : user.plan === 'enterprise'
                  ? "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400"
                  : "bg-muted text-muted-foreground"
            )}>
              {user.plan === 'pro' ? 'Pro' : user.plan === 'enterprise' ? 'Enterprise' : 'Free'}
            </span>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                isActive
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Usage Stats */}
      <div className="border-t border-sidebar-border p-4">
        <div className="rounded-lg bg-sidebar-accent/50 p-4">
          <div className="mb-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">이번 달 논문</span>
            <span className="font-medium">
              {user?.paperCount || 0}/{user?.monthlyLimit === -1 ? '∞' : user?.monthlyLimit || 5}
            </span>
          </div>
          <Progress value={Math.min(usagePercentage, 100)} className="h-2" />
          {user?.plan === 'free' && (
            <Button 
              variant="link" 
              size="sm" 
              className="mt-2 h-auto p-0 text-xs"
              asChild
            >
              <Link to="/pricing">
                <CreditCard className="h-3 w-3 mr-1" />
                Pro로 업그레이드
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Logout Button */}
      <div className="border-t border-sidebar-border p-4">
        <Button
          variant="ghost"
          className="w-full justify-start text-muted-foreground hover:text-foreground"
          onClick={handleLogout}
        >
          <LogOut className="h-4 w-4 mr-2" />
          로그아웃
        </Button>
      </div>
    </aside>
  );
}
