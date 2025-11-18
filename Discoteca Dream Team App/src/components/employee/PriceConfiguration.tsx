import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, DollarSign, Save } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface PriceConfigurationProps {
  onBack: () => void;
}

interface PriceItem {
  id: string;
  name: string;
  category: string;
  price: number;
}

const initialPrices: PriceItem[] = [
  { id: '1', name: 'Cerveza Nacional', category: 'Bebidas', price: 8000 },
  { id: '2', name: 'Cerveza Importada', category: 'Bebidas', price: 12000 },
  { id: '3', name: 'Whisky Premium', category: 'Licores', price: 350000 },
  { id: '4', name: 'Vodka Premium', category: 'Licores', price: 280000 },
  { id: '5', name: 'Ron Añejo', category: 'Licores', price: 320000 },
  { id: '6', name: 'Tequila', category: 'Licores', price: 300000 },
  { id: '7', name: 'Cóctel Casa', category: 'Cócteles', price: 25000 },
  { id: '8', name: 'Shot', category: 'Shots', price: 10000 },
  { id: '9', name: 'Cover Entrada', category: 'Servicios', price: 30000 },
  { id: '10', name: 'Mesa VIP Básica', category: 'Servicios', price: 500000 },
];

export function PriceConfiguration({ onBack }: PriceConfigurationProps) {
  const [prices, setPrices] = useState(initialPrices);

  const updatePrice = (id: string, newPrice: number) => {
    setPrices(prices.map(item => 
      item.id === id ? { ...item, price: newPrice } : item
    ));
  };

  const handleSave = () => {
    // Simulación de guardado - En producción esto actualizaría la base de datos
    toast.success('Precios actualizados correctamente');
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      <Button 
        onClick={onBack} 
        variant="ghost" 
        className="text-white hover:bg-white/10 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-white text-3xl flex items-center gap-2">
              <DollarSign className="w-8 h-8" />
              Configuración de Precios
            </h1>
            <p className="text-purple-200">Gestiona las tarifas de productos y servicios</p>
          </div>
          <Button onClick={handleSave} className="bg-green-600 hover:bg-green-700">
            <Save className="w-4 h-4 mr-2" />
            Guardar Cambios
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {['Bebidas', 'Licores', 'Cócteles', 'Shots', 'Servicios'].map(category => {
            const categoryItems = prices.filter(item => item.category === category);
            if (categoryItems.length === 0) return null;

            return (
              <Card key={category} className="bg-white/10 backdrop-blur-lg border-white/20">
                <CardHeader>
                  <CardTitle className="text-white">{category}</CardTitle>
                  <CardDescription className="text-purple-200">
                    Precios de {category.toLowerCase()}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categoryItems.map(item => (
                      <div 
                        key={item.id}
                        className="bg-white/5 p-4 rounded-lg flex items-center justify-between"
                      >
                        <div className="flex-1">
                          <p className="text-white">{item.name}</p>
                          <p className="text-purple-200 text-sm">Categoría: {item.category}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-purple-200">$</span>
                          <Input
                            type="number"
                            value={item.price}
                            onChange={(e) => updatePrice(item.id, parseInt(e.target.value) || 0)}
                            className="bg-white/20 border-white/30 text-white w-32"
                          />
                          <span className="text-purple-200 text-sm">COP</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-400/30 backdrop-blur-lg">
          <CardContent className="p-4">
            <p className="text-blue-200 text-sm">
              💡 <strong>Tip:</strong> Los cambios de precios se aplicarán inmediatamente. Asegúrate de comunicar los cambios al equipo antes de guardar.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
