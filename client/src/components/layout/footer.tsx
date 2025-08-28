export function Footer() {
  return (
    <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              AtomAI
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-sm">
              Internetowa kancelaria prawna wspomagana sztuczną inteligencją. 
              Profesjonalna pomoc prawna dostępna 24/7.
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Usługi
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Analiza dokumentów</li>
              <li>Pisma procesowe</li>
              <li>Konsultacje prawne</li>
              <li>Reprezentacja sądowa</li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-4">
              Kontakt
            </h4>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
              <li>Email: kontakt@atomai.pl</li>
              <li>Telefon: +48 123 456 789</li>
              <li>Adres: ul. Prawnicza 1, Warszawa</li>
            </ul>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
          <p className="text-xs text-gray-500 dark:text-gray-400 text-center">
            © 2024 AtomAI. Wszystkie prawa zastrzeżone. 
            Usługi prawne świadczone przez licencjonowanych prawników.
          </p>
        </div>
      </div>
    </footer>
  );
}