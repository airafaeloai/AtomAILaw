import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Download, FileText, Clock, Eye } from "lucide-react";

interface CaseCardProps {
  case: {
    id: string;
    title: string;
    status: string;
    priority: string;
    amount?: string;
    createdAt: string;
    analysisCompleted: boolean;
  };
}

export default function CaseCard({ case: caseItem }: CaseCardProps) {
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">Zakończona</Badge>;
      case 'analyzing':
        return <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100">W trakcie</Badge>;
      case 'pending':
        return <Badge className="bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-100">Oczekuje</Badge>;
      default:
        return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case 'premium':
        return 'Premium';
      case 'priority':
        return 'Priorytetowy';
      case 'standard':
      default:
        return 'Standard';
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pl-PL', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    });
  };

  // Mock progress for analyzing cases
  const progress = caseItem.status === 'analyzing' ? 75 : 100;

  return (
    <Card className="hover:shadow-md transition-shadow" data-testid={`case-card-${caseItem.id}`}>
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h4 className="text-lg font-semibold" data-testid={`case-title-${caseItem.id}`}>
              {caseItem.title}
            </h4>
            <p className="text-sm text-muted-foreground">
              Utworzono: {formatDate(caseItem.createdAt)}
            </p>
          </div>
          <div className="flex items-center space-x-2">
            {getStatusBadge(caseItem.status)}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-4 mb-4">
          <div className="bg-muted/50 p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Analiza</div>
            <div className="font-semibold">
              {caseItem.analysisCompleted ? 'Wykonana' : 
               caseItem.status === 'analyzing' ? 'W realizacji' : 'Oczekuje'}
            </div>
          </div>
          <div className="bg-muted/50 p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Pakiet</div>
            <div className="font-semibold">{getPriorityLabel(caseItem.priority)}</div>
          </div>
          <div className="bg-muted/50 p-3 rounded-lg">
            <div className="text-sm text-muted-foreground">Kwota</div>
            <div className="font-semibold">{caseItem.amount || 'Nie dotyczy'}</div>
          </div>
        </div>

        {/* Progress Bar for analyzing cases */}
        {caseItem.status === 'analyzing' && (
          <div className="mb-4">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>Postęp analizy</span>
              <span>{progress}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>
        )}

        {/* Estimated Completion for analyzing cases */}
        {caseItem.status === 'analyzing' && (
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3 mb-4">
            <div className="flex items-center">
              <Clock className="text-blue-600 dark:text-blue-400 mr-2 h-4 w-4" />
              <span className="text-sm">
                {caseItem.priority === 'premium' 
                  ? 'Szacowany czas ukończenia: 1 godzina'
                  : caseItem.priority === 'priority'
                  ? 'Szacowany czas ukończenia: 4 godziny' 
                  : 'Szacowany czas ukończenia: 24 godziny'}
              </span>
            </div>
          </div>
        )}

        {/* Available Documents for completed cases */}
        {caseItem.status === 'completed' && caseItem.analysisCompleted && (
          <div className="space-y-3 mb-4">
            <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center">
                <FileText className="text-green-600 dark:text-green-400 mr-3 h-5 w-5" />
                <div>
                  <div className="font-medium">Analiza prawna dokumentu</div>
                  <div className="text-sm text-muted-foreground">Gotowe do pobrania</div>
                </div>
              </div>
              <Button 
                variant="ghost" 
                size="sm" 
                className="text-green-600 dark:text-green-400"
                data-testid={`button-download-analysis-${caseItem.id}`}
              >
                <Download className="mr-1 h-4 w-4" />
                Pobierz
              </Button>
            </div>

            {/* Mock additional documents based on priority */}
            {caseItem.priority !== 'standard' && (
              <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center">
                  <FileText className="text-green-600 dark:text-green-400 mr-3 h-5 w-5" />
                  <div>
                    <div className="font-medium">Pismo procesowe</div>
                    <div className="text-sm text-muted-foreground">
                      Zakupione - {caseItem.priority === 'premium' ? '149 zł' : '79 zł'}
                    </div>
                  </div>
                </div>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-green-600 dark:text-green-400"
                  data-testid={`button-download-document-${caseItem.id}`}
                >
                  <Download className="mr-1 h-4 w-4" />
                  Pobierz
                </Button>
              </div>
            )}
          </div>
        )}

        {/* Action Button */}
        <div className="flex justify-end">
          <Button 
            variant="outline" 
            size="sm"
            data-testid={`button-view-case-${caseItem.id}`}
          >
            <Eye className="mr-1 h-4 w-4" />
            Szczegóły sprawy
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
