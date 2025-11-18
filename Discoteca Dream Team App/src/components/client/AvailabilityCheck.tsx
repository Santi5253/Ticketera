import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Search, Calendar, CheckCircle, XCircle } from 'lucide-react';

interface AvailabilityCheckProps {
  onBack: () => void;
}

const availabilityData = [
  { date: '2024-11-22', table: 'Mesa VIP #1', available: true },
  { date: '2024-11-22', table: 'Mesa VIP #2', available: false },
  { date: '2024-11-22', table: 'Mesa VIP #3', available: true },
  { date: '2024-11-23', table: 'Mesa VIP #1', available: true },
  { date: '2024-11-23', table: 'Mesa VIP #2', available: true },
];

export function AvailabilityCheck({ onBack }: AvailabilityCheckProps) {
  const [searchDate, setSearchDate] = useState('');
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setShowResults(true);
  };

  const filteredResults = availabilityData.filter(item => item.date === searchDate);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <Button 
        onClick={onBack} 
        variant="ghost" 
        className="text-white hover:bg-white/10 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <Card className="bg-white/10 backdrop-blur-lg border-white/20">
        <CardHeader>
          <CardTitle className="text-white text-2xl flex items-center gap-2">
            <Search className="w-6 h-6" />
            Consultar Disponibilidad
          </CardTitle>
          <CardDescription className="text-purple-200">
            Verifica qué mesas y eventos están disponibles
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSearch} className="space-y-4">
            <div className="flex gap-3">
              <div className="flex-1 space-y-2">
                <Label htmlFor="search-date" className="text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Selecciona una Fecha
                </Label>
                <Input
                  id="search-date"
                  type="date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>
              <div className="flex items-end">
                <Button type="submit" className="bg-pink-600 hover:bg-pink-700">
                  <Search className="w-4 h-4 mr-2" />
                  Buscar
                </Button>
              </div>
            </div>
          </form>

          {showResults && (
            <div className="space-y-4">
              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white text-lg mb-4">
                  Resultados para {new Date(searchDate + 'T00:00:00').toLocaleDateString('es-ES', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </h3>

                {filteredResults.length > 0 ? (
                  <div className="space-y-3">
                    {filteredResults.map((item, index) => (
                      <div 
                        key={index}
                        className="bg-white/5 p-4 rounded-lg flex items-center justify-between"
                      >
                        <div>
                          <p className="text-white">{item.table}</p>
                          <p className="text-purple-200 text-sm">Zona VIP - Capacidad 6-8 personas</p>
                        </div>
                        {item.available ? (
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-green-400" />
                            <span className="text-green-300">Disponible</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2">
                            <XCircle className="w-5 h-5 text-red-400" />
                            <span className="text-red-300">No Disponible</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-8">
                    <Search className="w-12 h-12 mx-auto text-purple-300 opacity-50 mb-3" />
                    <p className="text-purple-200">No hay información de disponibilidad para esta fecha</p>
                    <p className="text-purple-300 text-sm">Intenta con otra fecha o contáctanos directamente</p>
                  </div>
                )}
              </div>

              <div className="bg-blue-500/20 p-4 rounded-lg border border-blue-400/30">
                <h4 className="text-white mb-2">🎉 Próximos Eventos</h4>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-200">Noche de Reguetón</span>
                    <span className="text-white">Viernes 22 Nov</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-200">Fiesta Electrónica</span>
                    <span className="text-white">Sábado 23 Nov</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-purple-200">Latin Night</span>
                    <span className="text-white">Viernes 29 Nov</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
