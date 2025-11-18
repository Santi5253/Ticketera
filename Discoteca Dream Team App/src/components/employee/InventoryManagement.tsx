import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Package, AlertTriangle, Plus, Minus } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface InventoryManagementProps {
  onBack: () => void;
}

interface InventoryItem {
  id: string;
  name: string;
  category: string;
  stock: number;
  minStock: number;
  unit: string;
}

const initialInventory: InventoryItem[] = [
  { id: '1', name: 'Cerveza Nacional', category: 'Bebidas', stock: 120, minStock: 50, unit: 'unidades' },
  { id: '2', name: 'Cerveza Importada', category: 'Bebidas', stock: 45, minStock: 30, unit: 'unidades' },
  { id: '3', name: 'Whisky Premium', category: 'Licores', stock: 8, minStock: 10, unit: 'botellas' },
  { id: '4', name: 'Vodka Premium', category: 'Licores', stock: 15, minStock: 10, unit: 'botellas' },
  { id: '5', name: 'Ron Añejo', category: 'Licores', stock: 12, minStock: 10, unit: 'botellas' },
  { id: '6', name: 'Hielo', category: 'Insumos', stock: 25, minStock: 40, unit: 'kg' },
  { id: '7', name: 'Limones', category: 'Insumos', stock: 8, minStock: 15, unit: 'kg' },
];

export function InventoryManagement({ onBack }: InventoryManagementProps) {
  const [inventory, setInventory] = useState(initialInventory);

  const updateStock = (id: string, change: number) => {
    setInventory(inventory.map(item => 
      item.id === id ? { ...item, stock: Math.max(0, item.stock + change) } : item
    ));
    toast.success('Stock actualizado');
  };

  const lowStockItems = inventory.filter(item => item.stock < item.minStock);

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
              <Package className="w-8 h-8" />
              Gestión de Inventario
            </h1>
            <p className="text-purple-200">Control de stock y productos</p>
          </div>
        </div>

        {lowStockItems.length > 0 && (
          <Card className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border-red-400/30 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-6 h-6 text-red-300" />
                <div>
                  <p className="text-white">⚠️ Alerta de Stock Bajo</p>
                  <p className="text-red-200 text-sm">
                    {lowStockItems.length} {lowStockItems.length === 1 ? 'producto necesita' : 'productos necesitan'} reabastecimiento
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="grid grid-cols-1 gap-4">
          {['Bebidas', 'Licores', 'Insumos'].map(category => (
            <Card key={category} className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <CardTitle className="text-white">{category}</CardTitle>
                <CardDescription className="text-purple-200">
                  Productos de la categoría {category.toLowerCase()}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {inventory.filter(item => item.category === category).map(item => (
                    <div 
                      key={item.id}
                      className={`p-4 rounded-lg ${
                        item.stock < item.minStock 
                          ? 'bg-red-500/20 border border-red-400/30' 
                          : 'bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <p className="text-white">{item.name}</p>
                            {item.stock < item.minStock && (
                              <AlertTriangle className="w-4 h-4 text-red-400" />
                            )}
                          </div>
                          <p className="text-purple-200 text-sm">
                            Stock: {item.stock} {item.unit} | Mínimo: {item.minStock} {item.unit}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <Button 
                            size="sm"
                            variant="outline"
                            onClick={() => updateStock(item.id, -1)}
                            className="bg-red-500/20 text-white border-red-400/30 hover:bg-red-500/30"
                          >
                            <Minus className="w-4 h-4" />
                          </Button>
                          <span className="text-white min-w-12 text-center">
                            {item.stock}
                          </span>
                          <Button 
                            size="sm"
                            variant="outline"
                            onClick={() => updateStock(item.id, 1)}
                            className="bg-green-500/20 text-white border-green-400/30 hover:bg-green-500/30"
                          >
                            <Plus className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
