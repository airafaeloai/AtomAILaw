import { useQuery } from "@tanstack/react-query";
import Header from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  TriangleAlert, 
  FileText, 
  Eye, 
  Clock, 
  AlertCircle, 
  CheckCircle,
  Users,
  ClipboardList
} from "lucide-react";
import { useAuth } from "@/lib/auth";
import { Case } from "@shared/schema";

export default function OperatorPanel() {
  const { user } = useAuth();

  const { data: pendingCases = [], isLoading: loadingPending } = useQuery<Case[]>({
    queryKey: ['/api/operator/cases/pending'],
    enabled: !!user && (user.role === 'operator' || user.role === 'admin'),
  });

  const { data: assignedCases = [], isLoading: loadingAssigned } = useQuery<Case[]>({
    queryKey: ['/api/operator/cases/assigned'],
    enabled: !!user && (user.role === 'operator' || user.role === 'admin'),
  });

  if (!user || (user.role !== 'operator' && user.role !== 'admin')) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Brak uprawnień</h1>
            <p className="text-muted-foreground mb-6">
              Ta strona jest dostępna tylko dla operatorów i administratorów.
            </p>
            <Button asChild>
              <a href="/">Powrót do strony głównej</a>
            </Button>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const pendingCount = pendingCases.length;
  const inProgressCount = assignedCases.filter(c => c.status === 'analyzing').length;
  const completedToday = assignedCases.filter(c => 
    c.status === 'completed' && 
    new Date(c.updatedAt!).toDateString() === new Date().toDateString()
  ).length;

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-bold">Panel Operatora</h1>
                <p className="text-muted-foreground">Zarządzanie sprawami klientów</p>
              </div>
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-amber-600">{pendingCount}</div>
                  <div className="text-sm text-muted-foreground">Oczekujące</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{inProgressCount}</div>
                  <div className="text-sm text-muted-foreground">W trakcie</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{completedToday}</div>
                  <div className="text-sm text-muted-foreground">Ukończone dziś</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <ClipboardList className="h-8 w-8 text-primary" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Wszystkie zadania</p>
                  <p className="text-2xl font-bold">{pendingCount + inProgressCount}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Clock className="h-8 w-8 text-amber-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Średni czas</p>
                  <p className="text-2xl font-bold">2.5h</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Wydajność</p>
                  <p className="text-2xl font-bold">94%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <Users className="h-8 w-8 text-blue-600" />
                <div className="ml-4">
                  <p className="text-sm text-muted-foreground">Aktywni klienci</p>
                  <p className="text-2xl font-bold">127</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Pending Cases */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertCircle className="mr-2 h-5 w-5" />
                Kolejka zadań do realizacji
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingPending ? (
                <div className="text-center py-4">
                  <div className="animate-pulse">Ładowanie zadań...</div>
                </div>
              ) : pendingCases.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <CheckCircle className="h-12 w-12 mx-auto mb-4" />
                  <p>Brak zadań oczekujących</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {pendingCases.map((caseItem: any) => (
                    <Card key={caseItem.id} className={
                      caseItem.priority === 'premium' 
                        ? "border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800"
                        : caseItem.priority === 'priority'
                        ? "border-amber-200 bg-amber-50 dark:bg-amber-900/20 dark:border-amber-800"
                        : ""
                    }>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start">
                          <div className="flex items-start space-x-4">
                            <div className={`p-2 rounded-lg ${
                              caseItem.priority === 'premium'
                                ? "bg-red-100 dark:bg-red-900/40"
                                : caseItem.priority === 'priority'
                                ? "bg-amber-100 dark:bg-amber-900/40"
                                : "bg-blue-100 dark:bg-blue-900/40"
                            }`}>
                              {caseItem.priority === 'premium' ? (
                                <TriangleAlert className={`h-5 w-5 ${
                                  caseItem.priority === 'premium' 
                                    ? "text-red-600 dark:text-red-400"
                                    : "text-amber-600 dark:text-amber-400"
                                }`} />
                              ) : (
                                <FileText className="text-blue-600 dark:text-blue-400 h-5 w-5" />
                              )}
                            </div>
                            <div>
                              <h5 className="font-semibold">
                                Pakiet {caseItem.priority === 'premium' ? 'Premium' : caseItem.priority === 'priority' ? 'Priorytetowy' : 'Standard'} - {caseItem.title}
                              </h5>
                              <p className="text-sm text-muted-foreground">ID: {caseItem.id}</p>
                              <p className="text-sm">
                                {caseItem.priority === 'premium' && <span className="text-red-600 dark:text-red-400 font-medium">Ekspresowa realizacja</span>}
                                {caseItem.priority === 'priority' && <span className="text-amber-600 dark:text-amber-400 font-medium">Priorytetowy</span>}
                                {caseItem.priority === 'standard' && <span className="text-blue-600 dark:text-blue-400">Standard</span>}
                              </p>
                            </div>
                          </div>
                          <Button 
                            size="sm" 
                            className={caseItem.priority === 'premium' ? "bg-red-600 hover:bg-red-700" : ""}
                            data-testid={`button-process-case-${caseItem.id}`}
                          >
                            <Eye className="mr-1 h-4 w-4" />
                            {caseItem.priority === 'premium' ? 'Realizuj' : 'Przejrzyj'}
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>

          {/* Assigned Cases */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <FileText className="mr-2 h-5 w-5" />
                Moje przypisane sprawy
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loadingAssigned ? (
                <div className="text-center py-4">
                  <div className="animate-pulse">Ładowanie spraw...</div>
                </div>
              ) : assignedCases.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <ClipboardList className="h-12 w-12 mx-auto mb-4" />
                  <p>Brak przypisanych spraw</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {assignedCases.slice(0, 5).map((caseItem: any) => (
                    <Card key={caseItem.id}>
                      <CardContent className="p-4">
                        <div className="flex justify-between items-start mb-3">
                          <div>
                            <h5 className="font-semibold">{caseItem.title}</h5>
                            <p className="text-sm text-muted-foreground">ID: {caseItem.id}</p>
                          </div>
                          <Badge variant={caseItem.status === 'completed' ? 'default' : 'secondary'}>
                            {caseItem.status === 'completed' ? 'Ukończone' : 
                             caseItem.status === 'analyzing' ? 'W trakcie' : 'Oczekuje'}
                          </Badge>
                        </div>
                        
                        {caseItem.status === 'analyzing' && (
                          <div className="mb-3">
                            <div className="flex justify-between text-sm text-muted-foreground mb-1">
                              <span>Postęp</span>
                              <span>75%</span>
                            </div>
                            <Progress value={75} className="h-2" />
                          </div>
                        )}

                        <div className="flex justify-between items-center">
                          <span className="text-sm text-muted-foreground">
                            {new Date(caseItem.createdAt).toLocaleDateString()}
                          </span>
                          <Button variant="outline" size="sm" data-testid={`button-view-case-${caseItem.id}`}>
                            <Eye className="mr-1 h-4 w-4" />
                            Szczegóły
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Szybkie akcje komunikacji z klientem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              <Button variant="outline" size="sm" className="bg-orange-100 text-orange-800 hover:bg-orange-200 border-orange-300 dark:bg-orange-900/40 dark:text-orange-200 dark:border-orange-700" data-testid="button-unclear-scans">
                <AlertCircle className="mr-1 h-4 w-4" />
                Niewyraźne skany
              </Button>
              <Button variant="outline" size="sm" className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-blue-300 dark:bg-blue-900/40 dark:text-blue-200 dark:border-blue-700" data-testid="button-need-info">
                <AlertCircle className="mr-1 h-4 w-4" />
                Potrzebne dodatkowe info
              </Button>
              <Button variant="outline" size="sm" className="bg-green-100 text-green-800 hover:bg-green-200 border-green-300 dark:bg-green-900/40 dark:text-green-200 dark:border-green-700" data-testid="button-analysis-complete">
                <CheckCircle className="mr-1 h-4 w-4" />
                Analiza ukończona
              </Button>
              <Button variant="outline" size="sm" className="bg-purple-100 text-purple-800 hover:bg-purple-200 border-purple-300 dark:bg-purple-900/40 dark:text-purple-200 dark:border-purple-700" data-testid="button-documents-ready">
                <FileText className="mr-1 h-4 w-4" />
                Pisma gotowe
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Footer />
    </div>
  );
}
