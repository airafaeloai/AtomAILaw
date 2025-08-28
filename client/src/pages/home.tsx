import Header from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import DocumentUpload from "@/components/document-upload";
import PricingCards from "@/components/pricing-cards";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { 
  Upload, 
  Brain, 
  FileText, 
  Shield, 
  UserCheck, 
  Lock, 
  TrendingUp,
  Handshake,
  CheckCircle,
  Clock,
  Download,
  Plus,
  TriangleAlert,
  Eye,
  File,
  AlertCircle
} from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section id="home" className="hero-gradient py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h1 className="text-5xl font-bold mb-6 leading-tight">
                Profesjonalna analiza dokumentów prawnych z AI
              </h1>
              <p className="text-xl mb-8 text-white/90">
                Otrzymaj szybką analizę swoich dokumentów prawnych i spersonalizowane pisma procesowe. 
                Nasze AI wspiera Cię w każdym kroku sprawy prawnej.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="bg-accent text-accent-foreground hover:bg-accent/90"
                  data-testid="button-upload-document"
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Zamów analizę dokumentu
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-white text-white hover:bg-white/10"
                  data-testid="button-watch-demo"
                >
                  <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                  </svg>
                  Zobacz jak to działa
                </Button>
              </div>
            </div>
            
            {/* Professional document preview mockup */}
            <div className="relative">
              <div className="bg-white dark:bg-card rounded-xl shadow-2xl p-6 transform rotate-2 hover:rotate-0 transition-transform">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-2">
                    <File className="text-red-500 h-5 w-5" />
                    <span className="font-semibold text-gray-800 dark:text-foreground">Wezwanie do zapłaty</span>
                  </div>
                  <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                    Przeanalizowany
                  </Badge>
                </div>
                <div className="space-y-2 text-sm text-gray-600 dark:text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Kwota:</span>
                    <span className="font-semibold">2,500 zł</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Termin:</span>
                    <span className="font-semibold text-red-600">14 dni</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Wierzyciel:</span>
                    <span className="font-semibold">ABC Sp. z o.o.</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-border">
                  <p className="text-xs text-gray-500 dark:text-muted-foreground flex items-center">
                    <Brain className="mr-1 h-3 w-3" />
                    Analiza AI: Wykryto 3 możliwe nieprawidłowości prawne
                  </p>
                </div>
              </div>

              {/* Floating analysis results */}
              <div className="absolute -bottom-4 -right-4 bg-accent text-accent-foreground p-4 rounded-lg shadow-lg">
                <div className="text-2xl font-bold">59 zł</div>
                <div className="text-sm">Analiza + pismo</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="services" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Jak działa nasza platforma?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Prosty 3-krokowy proces od wgrania dokumentu do otrzymania profesjonalnych pism prawnych
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Step 1: Upload */}
            <div className="text-center">
              <div className="bg-primary/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Upload className="text-primary h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">1. Wgraj dokument</h3>
              <p className="text-muted-foreground">
                Prześlij swoje dokumenty prawne w formacie PDF, JPG lub PNG. 
                Możesz też zrobić zdjęcie telefonem.
              </p>
            </div>

            {/* Step 2: Analysis */}
            <div className="text-center">
              <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Brain className="text-accent h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">2. Analiza AI</h3>
              <p className="text-muted-foreground">
                Nasza sztuczna inteligencja analizuje treść dokumentu i identyfikuje kluczowe 
                elementy prawne oraz możliwe działania.
              </p>
            </div>

            {/* Step 3: Documents */}
            <div className="text-center">
              <div className="bg-green-100 dark:bg-green-900/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <FileText className="text-green-600 dark:text-green-400 h-8 w-8" />
              </div>
              <h3 className="text-xl font-semibold mb-4">3. Otrzymaj pisma</h3>
              <p className="text-muted-foreground">
                Dostaniesz spersonalizowane pisma prawne gotowe do wysłania, 
                wraz z instrukcjami co dalej zrobić.
              </p>
            </div>
          </div>

          {/* Document Upload Demo */}
          <Card className="shadow-lg">
            <CardContent className="p-8">
              <h3 className="text-2xl font-semibold mb-6 text-center">Rozpocznij analizę swojego dokumentu</h3>
              <DocumentUpload />
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Wybierz pakiet dla siebie</h2>
            <p className="text-xl text-muted-foreground">Transparentne ceny bez ukrytych kosztów</p>
          </div>
          <PricingCards />
        </div>
      </section>

      {/* User Dashboard Preview */}
      <section className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Panel "Moje Sprawy"</h2>
            <p className="text-xl text-muted-foreground">Zarządzaj wszystkimi swoimi sprawami w jednym miejscu</p>
          </div>

          <Card className="shadow-lg overflow-hidden">
            {/* Dashboard Header */}
            <div className="bg-primary text-primary-foreground p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-semibold">Panel Użytkownika</h3>
                  <p className="opacity-90">Witaj, Jan Kowalski</p>
                </div>
                <Button variant="secondary" data-testid="button-new-case">
                  <Plus className="mr-2 h-4 w-4" />
                  Nowa Sprawa
                </Button>
              </div>
            </div>

            {/* Cases List */}
            <div className="p-6">
              <div className="grid gap-6">
                {/* Case 1 - Completed */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-semibold">Wezwanie ABC Sp. z o.o.</h4>
                        <p className="text-sm text-muted-foreground">Utworzono: 15.01.2024</p>
                      </div>
                      <Badge className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-100">
                        Zakończona
                      </Badge>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Analiza</div>
                        <div className="font-semibold">Wykonana</div>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Pisma</div>
                        <div className="font-semibold">2 zakupione</div>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Kwota</div>
                        <div className="font-semibold">2,500 zł</div>
                      </div>
                    </div>

                    {/* Available Documents */}
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <div className="flex items-center">
                          <File className="text-green-600 dark:text-green-400 mr-3 h-5 w-5" />
                          <div>
                            <div className="font-medium">Analiza prawna dokumentu</div>
                            <div className="text-sm text-muted-foreground">Gotowe do pobrania</div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-green-600 dark:text-green-400" data-testid="button-download-analysis">
                          <Download className="mr-1 h-4 w-4" />
                          Pobierz
                        </Button>
                      </div>

                      <div className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <div className="flex items-center">
                          <FileText className="text-green-600 dark:text-green-400 mr-3 h-5 w-5" />
                          <div>
                            <div className="font-medium">Sprzeciw wobec wezwania</div>
                            <div className="text-sm text-muted-foreground">Zakupione - 59 zł</div>
                          </div>
                        </div>
                        <Button variant="ghost" size="sm" className="text-green-600 dark:text-green-400" data-testid="button-download-document">
                          <Download className="mr-1 h-4 w-4" />
                          Pobierz
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Case 2 - In Progress */}
                <Card className="hover:shadow-md transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="text-lg font-semibold">Nakaz zapłaty - Sąd Rejonowy</h4>
                        <p className="text-sm text-muted-foreground">Utworzono: 20.01.2024</p>
                      </div>
                      <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-900 dark:text-amber-100">
                        W trakcie
                      </Badge>
                    </div>
                    
                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Analiza</div>
                        <div className="font-semibold">W realizacji</div>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Pakiet</div>
                        <div className="font-semibold">Priorytetowy</div>
                      </div>
                      <div className="bg-muted/50 p-3 rounded-lg">
                        <div className="text-sm text-muted-foreground">Kwota</div>
                        <div className="font-semibold">15,000 zł</div>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-4">
                      <div className="flex justify-between text-sm text-muted-foreground mb-2">
                        <span>Postęp analizy</span>
                        <span>75%</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>

                    {/* Estimated Completion */}
                    <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-3">
                      <div className="flex items-center">
                        <Clock className="text-blue-600 dark:text-blue-400 mr-2 h-4 w-4" />
                        <span className="text-sm">Szacowany czas ukończenia: 2 godziny</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* Case 3 - New */}
                <Card className="border-2 border-dashed border-border hover:border-primary transition-colors cursor-pointer">
                  <CardContent className="p-8 text-center">
                    <Plus className="h-12 w-12 text-muted-foreground mb-4 mx-auto" />
                    <h4 className="text-lg font-semibold mb-2">Dodaj nową sprawę</h4>
                    <p className="text-muted-foreground">Wgraj dokument aby rozpocząć nową analizę prawną</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Operator Panel Preview */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Panel Operatora</h2>
            <p className="text-xl text-muted-foreground">Zaawansowane narzędzia dla profesjonalistów</p>
          </div>

          <Card className="shadow-lg overflow-hidden">
            {/* Operator Header */}
            <div className="bg-secondary p-6 border-b border-border">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-2xl font-semibold">Panel Operatora</h3>
                  <p className="text-muted-foreground">Zarządzanie sprawami klientów</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-amber-600">5</div>
                    <div className="text-sm text-muted-foreground">Oczekujące</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">3</div>
                    <div className="text-sm text-muted-foreground">W trakcie</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">12</div>
                    <div className="text-sm text-muted-foreground">Ukończone</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tasks Queue */}
            <div className="p-6">
              <h4 className="text-lg font-semibold mb-4">Kolejka zadań do realizacji</h4>
              
              <div className="space-y-4">
                {/* High Priority Task */}
                <Card className="border-red-200 bg-red-50 dark:bg-red-900/20 dark:border-red-800">
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-4">
                        <div className="bg-red-100 dark:bg-red-900/40 p-2 rounded-lg">
                          <TriangleAlert className="text-red-600 dark:text-red-400 h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="font-semibold text-red-900 dark:text-red-100">Pakiet Premium - Nakaz zapłaty</h5>
                          <p className="text-sm text-red-700 dark:text-red-300">Klient: Anna Nowak | ID: #2024-156</p>
                          <p className="text-sm text-red-600 dark:text-red-400 font-medium">Ekspresowa realizacja - 45 min pozostało</p>
                        </div>
                      </div>
                      <Button size="sm" className="bg-red-600 hover:bg-red-700" data-testid="button-process-case">
                        <Eye className="mr-1 h-4 w-4" />
                        Realizuj
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                {/* Normal Priority Tasks */}
                <Card>
                  <CardContent className="p-4">
                    <div className="flex justify-between items-start">
                      <div className="flex items-start space-x-4">
                        <div className="bg-blue-100 dark:bg-blue-900/40 p-2 rounded-lg">
                          <FileText className="text-blue-600 dark:text-blue-400 h-5 w-5" />
                        </div>
                        <div>
                          <h5 className="font-semibold">Pakiet Priorytetowy - Wezwanie do zapłaty</h5>
                          <p className="text-sm text-muted-foreground">Klient: Marek Kowalski | ID: #2024-157</p>
                          <p className="text-sm text-blue-600 dark:text-blue-400">Priorytetowy - 3h 20min pozostało</p>
                        </div>
                      </div>
                      <Button size="sm" variant="outline" data-testid="button-review-case">
                        <Eye className="mr-1 h-4 w-4" />
                        Przejrzyj
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-muted/30 p-6 border-t border-border">
              <h5 className="font-semibold mb-3">Szybkie akcje komunikacji z klientem</h5>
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
            </div>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">O AtomAI Kancelaria Prawna</h2>
              <p className="text-lg text-muted-foreground mb-6">
                Jesteśmy pionierami w wykorzystywaniu sztucznej inteligencji do obsługi prawnej. 
                Nasze rozwiązania łączą zaawansowaną technologię z wiedzą doświadczonych prawników.
              </p>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <Shield className="text-primary h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">100% zgodność z prawem polskim</h4>
                    <p className="text-muted-foreground text-sm">Wszystkie dokumenty są przygotowywane zgodnie z obowiązującymi przepisami</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <UserCheck className="text-primary h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Weryfikacja przez prawników</h4>
                    <p className="text-muted-foreground text-sm">Każdy dokument jest sprawdzany przez wykwalifikowanego prawnika</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-lg mt-1">
                    <Lock className="text-primary h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="font-semibold">Pełna prywatność i bezpieczeństwo</h4>
                    <p className="text-muted-foreground text-sm">Twoje dane są chronione najwyższymi standardami bezpieczeństwa</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Professional legal office illustration */}
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <Card className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-3">
                        <Brain className="text-primary h-6 w-6" />
                      </div>
                      <h5 className="font-semibold text-sm">AI Analysis</h5>
                      <p className="text-xs text-muted-foreground">Zaawansowane algorytmy</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-3">
                        <svg className="text-accent h-6 w-6" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M3 5a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2 2h-2.22l.123.489.804.804A1 1 0 0113 18H7a1 1 0 01-.707-1.707l.804-.804L7.22 15H5a2 2 0 01-2-2V5zm5.771 7H5V5h10v7H8.771z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <h5 className="font-semibold text-sm">Prawo</h5>
                      <p className="text-xs text-muted-foreground">Eksperci prawni</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-lg flex items-center justify-center mb-3">
                        <TrendingUp className="text-green-600 dark:text-green-400 h-6 w-6" />
                      </div>
                      <h5 className="font-semibold text-sm">Efektywność</h5>
                      <p className="text-xs text-muted-foreground">Szybkie rezultaty</p>
                    </CardContent>
                  </Card>
                  
                  <Card className="shadow-sm">
                    <CardContent className="p-4">
                      <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-lg flex items-center justify-center mb-3">
                        <Handshake className="text-purple-600 dark:text-purple-400 h-6 w-6" />
                      </div>
                      <h5 className="font-semibold text-sm">Zaufanie</h5>
                      <p className="text-xs text-muted-foreground">Zadowoleni klienci</p>
                    </CardContent>
                  </Card>
                </div>
              </div>

              {/* Floating stats */}
              <div className="absolute -top-6 -right-6 bg-card rounded-xl p-4 shadow-lg border">
                <div className="text-2xl font-bold text-primary">2,847</div>
                <div className="text-sm text-muted-foreground">Analizowanych spraw</div>
              </div>
              
              <div className="absolute -bottom-6 -left-6 bg-accent text-accent-foreground rounded-xl p-4 shadow-lg">
                <div className="text-2xl font-bold">98.5%</div>
                <div className="text-sm opacity-90">Skuteczność</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
