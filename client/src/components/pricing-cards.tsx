import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useAuth } from "@/lib/auth";
import { useLocation } from "wouter";

const pricingPlans = [
  {
    id: 'standard',
    name: 'Standard',
    price: '29',
    description: 'Podstawowa analiza',
    popular: false,
    features: [
      'Analiza dokumentu w 24h',
      'Identyfikacja kluczowych elementów',
      'Sugestie działań prawnych',
      'Wsparcie email'
    ]
  },
  {
    id: 'priority',
    name: 'Priorytetowy',
    price: '79',
    description: 'Analiza + pierwsze pismo',
    popular: true,
    features: [
      'Analiza dokumentu w 4h',
      'Szczegółowa analiza prawna',
      '1 pismo procesowe gratis',
      'Weryfikacja przez prawnika',
      'Wsparcie telefoniczne'
    ]
  },
  {
    id: 'premium',
    name: 'Premium',
    price: '149',
    description: 'Pełna obsługa sprawy',
    popular: false,
    features: [
      'Ekspresowa analiza w 1h',
      'Pełna dokumentacja sprawy',
      '3 pisma procesowe',
      'Konsultacja z prawnikiem',
      'Priorytetowe wsparcie 24/7'
    ]
  }
];

export default function PricingCards() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  const handleSelectPlan = (planId: string) => {
    if (!user) {
      setLocation('/login');
      return;
    }

    // In a real implementation, this would initiate the payment process
    // For now, redirect to dashboard
    setLocation('/dashboard');
  };

  return (
    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
      {pricingPlans.map((plan) => (
        <Card 
          key={plan.id}
          className={`relative hover:shadow-lg transition-shadow ${
            plan.popular ? 'border-2 border-primary' : 'border border-border'
          }`}
          data-testid={`pricing-card-${plan.id}`}
        >
          {plan.popular && (
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <Badge className="bg-primary text-primary-foreground px-4 py-1">
                Najpopularniejszy
              </Badge>
            </div>
          )}
          
          <CardHeader className="text-center pb-8">
            <h3 className="text-2xl font-semibold mb-2">{plan.name}</h3>
            <div className="text-4xl font-bold text-primary mb-2">
              {plan.price} <span className="text-lg font-normal">zł</span>
            </div>
            <p className="text-muted-foreground">{plan.description}</p>
          </CardHeader>
          
          <CardContent>
            <ul className="space-y-4 mb-8">
              {plan.features.map((feature, index) => (
                <li key={index} className="flex items-center">
                  <Check className="text-green-500 mr-3 h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>
            
            <Button 
              className={`w-full py-3 ${
                plan.popular 
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                  : plan.id === 'premium'
                  ? 'bg-accent text-accent-foreground hover:bg-accent/90'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
              onClick={() => handleSelectPlan(plan.id)}
              data-testid={`button-select-${plan.id}`}
            >
              Wybierz {plan.name}
            </Button>
          </CardContent>
        </Card>
      ))}
      
      {/* Payment Methods */}
      <div className="md:col-span-3 mt-16 text-center">
        <p className="text-muted-foreground mb-6">Akceptujemy wszystkie popularne metody płatności</p>
        <div className="flex justify-center items-center space-x-8 opacity-60">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-5 bg-blue-600 rounded text-white text-xs flex items-center justify-center font-bold">
              VISA
            </div>
            <div className="w-8 h-5 bg-red-600 rounded text-white text-xs flex items-center justify-center font-bold">
              MC
            </div>
          </div>
          <div className="text-sm font-semibold">BLIK</div>
          <div className="text-sm">Google Pay</div>
          <div className="text-sm">Apple Pay</div>
          <div className="text-sm">Przelewy24</div>
        </div>
      </div>
    </div>
  );
}
