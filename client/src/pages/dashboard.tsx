import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import CaseCard from "@/components/case-card";
import DocumentUpload from "@/components/document-upload";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Plus, FileText, Clock, CheckCircle, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Case, Notification } from "@shared/schema";

export default function Dashboard() {
  const { user } = useAuth();
  const [isNewCaseDialogOpen, setIsNewCaseDialogOpen] = useState(false);

  const { data: cases = [], isLoading } = useQuery<Case[]>({
    queryKey: ['/api/cases'],
    enabled: !!user,
  });

  const { data: notifications = [] } = useQuery<Notification[]>({
    queryKey: ['/api/notifications'],
    enabled: !!user,
  });

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Zaloguj się aby zobaczyć swój panel</h1>
            <Button asChild>
              <a href="/login">Zaloguj się</a>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const completedCases = cases.filter(c => c.status === 'completed').length;
  const pendingCases = cases.filter(c => c.status === 'pending' || c.status === 'analyzing').length;
  const unreadNotifications = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="bg-primary text-primary-foreground rounded-xl p-6 mb-8">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-3xl font-bold">Panel Użytkownika</h1>
              <p className="opacity-90">Witaj, {user.firstName || user.email}</p>
            </div>
            <Dialog open={isNewCaseDialogOpen} onOpenChange={setIsNewCaseDialogOpen}>
              <DialogTrigger asChild>
                <Button variant="secondary" size="lg" data-testid="button-new-case">
                  <Plus className="mr-2 h-5 w-5" />
                  Nowa Sprawa
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Rozpocznij nową sprawę</DialogTitle>
                </DialogHeader>
                <DocumentUpload onUploadComplete={() => setIsNewCaseDialogOpen(false)} />
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <FileText className="h-8 w-8 text-primary" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Wszystkie sprawy</p>
                  <p className="text-2xl font-bold">{cases.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-amber-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">W trakcie</p>
                  <p className="text-2xl font-bold">{pendingCases}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Zakończone</p>
                  <p className="text-2xl font-bold">{completedCases}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <AlertCircle className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Powiadomienia</p>
                  <p className="text-2xl font-bold">{unreadNotifications}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Notifications */}
        {unreadNotifications > 0 && (
          <Card className="mb-8">
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="mr-2 h-5 w-5" />
                Najnowsze powiadomienia
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {notifications
                  .filter((n: any) => !n.isRead)
                  .slice(0, 3)
                  .map((notification: any) => (
                    <div key={notification.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                      <div className="flex items-center">
                        <Badge variant={notification.type === 'success' ? 'default' : 'secondary'} className="mr-3">
                          {notification.type}
                        </Badge>
                        <div>
                          <div className="font-medium">{notification.title}</div>
                          <div className="text-sm text-muted-foreground">{notification.message}</div>
                        </div>
                      </div>
                      <Button variant="ghost" size="sm" data-testid={`button-mark-read-${notification.id}`}>
                        Oznacz jako przeczytane
                      </Button>
                    </div>
                  ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Cases List */}
        <Card>
          <CardHeader>
            <CardTitle>Moje sprawy</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-8">
                <div className="animate-pulse">Ładowanie spraw...</div>
              </div>
            ) : cases.length === 0 ? (
              <div className="text-center py-8">
                <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Nie masz jeszcze żadnych spraw</h3>
                <p className="text-muted-foreground mb-6">Rozpocznij pierwszą sprawę wgrywając dokument do analizy</p>
                <Dialog open={isNewCaseDialogOpen} onOpenChange={setIsNewCaseDialogOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="button-start-first-case">
                      <Plus className="mr-2 h-4 w-4" />
                      Rozpocznij pierwszą sprawę
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <DialogHeader>
                      <DialogTitle>Rozpocznij nową sprawę</DialogTitle>
                    </DialogHeader>
                    <DocumentUpload onUploadComplete={() => setIsNewCaseDialogOpen(false)} />
                  </DialogContent>
                </Dialog>
              </div>
            ) : (
              <div className="space-y-6">
                {cases.map((caseItem: any) => (
                  <CaseCard key={caseItem.id} case={caseItem} />
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
