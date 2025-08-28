import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Moon, Sun, User, LogOut } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useAuth } from "@/lib/auth";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";

export default function Header() {
  const [, setLocation] = useLocation();
  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleLogout = () => {
    logout();
    setLocation("/");
  };

  const NavigationMenu = () => (
    <>
      <a 
        href="#home" 
        className="text-foreground hover:text-primary transition-colors"
        data-testid="nav-home"
      >
        Strona Główna
      </a>
      <a 
        href="#services" 
        className="text-muted-foreground hover:text-primary transition-colors"
        data-testid="nav-services"
      >
        Usługi
      </a>
      <a 
        href="#pricing" 
        className="text-muted-foreground hover:text-primary transition-colors"
        data-testid="nav-pricing"
      >
        Cennik
      </a>
      <a 
        href="#about" 
        className="text-muted-foreground hover:text-primary transition-colors"
        data-testid="nav-about"
      >
        O Nas
      </a>
      {user && user.role === 'operator' && (
        <a 
          href="/operator" 
          className="text-muted-foreground hover:text-primary transition-colors"
          data-testid="nav-operator"
        >
          Panel Operatora
        </a>
      )}
    </>
  );

  return (
    <header className="bg-card border-b border-border sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <a href="/" className="block" data-testid="logo">
                <h1 className="text-2xl font-bold text-primary">AtomAI</h1>
                <p className="text-xs text-muted-foreground">Kancelaria Prawna</p>
              </a>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <NavigationMenu />
          </nav>

          {/* Desktop Auth & Theme */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" data-testid="user-menu">
                    <User className="mr-2 h-4 w-4" />
                    {user.firstName || user.email}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <a href="/dashboard" data-testid="menu-dashboard">Panel użytkownika</a>
                  </DropdownMenuItem>
                  {(user.role === 'operator' || user.role === 'admin') && (
                    <DropdownMenuItem asChild>
                      <a href="/operator" data-testid="menu-operator">Panel operatora</a>
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} data-testid="menu-logout">
                    <LogOut className="mr-2 h-4 w-4" />
                    Wyloguj się
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Button 
                  variant="ghost" 
                  onClick={() => setLocation("/login")}
                  data-testid="button-login"
                >
                  Zaloguj się
                </Button>
                <Button 
                  onClick={() => setLocation("/register")}
                  data-testid="button-register"
                >
                  Zarejestruj się
                </Button>
              </>
            )}
            
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleThemeToggle}
              data-testid="button-theme-toggle"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center space-x-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={handleThemeToggle}
              data-testid="button-theme-toggle-mobile"
            >
              {theme === "dark" ? (
                <Sun className="h-5 w-5" />
              ) : (
                <Moon className="h-5 w-5" />
              )}
            </Button>
            
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col space-y-4 mt-8">
                  <NavigationMenu />
                  
                  <div className="border-t border-border pt-4">
                    {user ? (
                      <div className="space-y-2">
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start"
                          onClick={() => setLocation("/dashboard")}
                          data-testid="mobile-dashboard"
                        >
                          <User className="mr-2 h-4 w-4" />
                          Panel użytkownika
                        </Button>
                        {(user.role === 'operator' || user.role === 'admin') && (
                          <Button 
                            variant="ghost" 
                            className="w-full justify-start"
                            onClick={() => setLocation("/operator")}
                            data-testid="mobile-operator"
                          >
                            Panel operatora
                          </Button>
                        )}
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start"
                          onClick={handleLogout}
                          data-testid="mobile-logout"
                        >
                          <LogOut className="mr-2 h-4 w-4" />
                          Wyloguj się
                        </Button>
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Button 
                          variant="ghost" 
                          className="w-full justify-start"
                          onClick={() => setLocation("/login")}
                          data-testid="mobile-login"
                        >
                          Zaloguj się
                        </Button>
                        <Button 
                          className="w-full"
                          onClick={() => setLocation("/register")}
                          data-testid="mobile-register"
                        >
                          Zarejestruj się
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
