import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, ShoppingCart, Plus, Trash2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface RegisterSaleProps {
  onBack: () => void;
}

interface OrderItem {
  id: string;
  product: string;
  quantity: number;
  price: number;
}

const products = [
  { id: '1', name: 'Cerveza Nacional', price: 8000 },
  { id: '2', name: 'Cerveza Importada', price: 12000 },
  { id: '3', name: 'Whisky Premium', price: 350000 },
  { id: '4', name: 'Vodka Premium', price: 280000 },
  { id: '5', name: 'Ron Añejo', price: 320000 },
  { id: '6', name: 'Tequila', price: 300000 },
  { id: '7', name: 'Cóctel Casa', price: 25000 },
  { id: '8', name: 'Shot', price: 10000 },
];

export function RegisterSale({ onBack }: RegisterSaleProps) {
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [selectedProduct, setSelectedProduct] = useState('');
  const [quantity, setQuantity] = useState('1');
  const [tableNumber, setTableNumber] = useState('');

  const addItem = () => {
    if (!selectedProduct) {
      toast.error('Selecciona un producto');
      return;
    }

    const product = products.find(p => p.id === selectedProduct);
    if (!product) return;

    const newItem: OrderItem = {
      id: Math.random().toString(36).substr(2, 9),
      product: product.name,
      quantity: parseInt(quantity),
      price: product.price
    };

    setOrderItems([...orderItems, newItem]);
    setSelectedProduct('');
    setQuantity('1');
  };

  const removeItem = (id: string) => {
    setOrderItems(orderItems.filter(item => item.id !== id));
  };

  const total = orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderItems.length === 0) {
      toast.error('Agrega al menos un producto');
      return;
    }
    // Simulación de registro - En producción esto insertaría en la base de datos
    toast.success(`Venta registrada - Total: $${total.toLocaleString('es-CO')} COP`);
    setTimeout(() => onBack(), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto p-6">
      <Button 
        onClick={onBack} 
        variant="ghost" 
        className="text-white hover:bg-white/10 mb-6"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Volver
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white text-2xl flex items-center gap-2">
                <ShoppingCart className="w-6 h-6" />
                Registrar Venta
              </CardTitle>
              <CardDescription className="text-purple-200">
                Agrega productos y genera la orden
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="table" className="text-white">Mesa / Ubicación</Label>
                <Input
                  id="table"
                  type="text"
                  placeholder="Ej: Mesa VIP #3, Barra, etc."
                  value={tableNumber}
                  onChange={(e) => setTableNumber(e.target.value)}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white mb-3">Agregar Productos</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="md:col-span-2 space-y-2">
                    <Label htmlFor="product" className="text-white">Producto</Label>
                    <Select value={selectedProduct} onValueChange={setSelectedProduct}>
                      <SelectTrigger className="bg-white/20 border-white/30 text-white">
                        <SelectValue placeholder="Selecciona un producto" />
                      </SelectTrigger>
                      <SelectContent>
                        {products.map(product => (
                          <SelectItem key={product.id} value={product.id}>
                            {product.name} - ${product.price.toLocaleString('es-CO')}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="quantity" className="text-white">Cantidad</Label>
                    <div className="flex gap-2">
                      <Input
                        id="quantity"
                        type="number"
                        min="1"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        className="bg-white/20 border-white/30 text-white"
                      />
                      <Button type="button" onClick={addItem} className="bg-green-600 hover:bg-green-700">
                        <Plus className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <h3 className="text-white mb-3">Productos en la Orden</h3>
                {orderItems.length === 0 ? (
                  <div className="text-center py-8 text-purple-200">
                    <ShoppingCart className="w-12 h-12 mx-auto opacity-50 mb-2" />
                    <p>No hay productos agregados</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {orderItems.map(item => (
                      <div key={item.id} className="bg-white/5 p-3 rounded-lg flex items-center justify-between">
                        <div>
                          <p className="text-white">{item.product}</p>
                          <p className="text-purple-200 text-sm">
                            Cantidad: {item.quantity} x ${item.price.toLocaleString('es-CO')} = ${(item.quantity * item.price).toLocaleString('es-CO')}
                          </p>
                        </div>
                        <Button 
                          variant="ghost" 
                          size="sm"
                          onClick={() => removeItem(item.id)}
                          className="text-red-400 hover:text-red-300 hover:bg-red-500/20"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 sticky top-6">
            <CardHeader>
              <CardTitle className="text-white">Resumen de Venta</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-purple-200">
                  <span>Subtotal:</span>
                  <span>${total.toLocaleString('es-CO')}</span>
                </div>
                <div className="flex justify-between text-purple-200">
                  <span>IVA (19%):</span>
                  <span>${(total * 0.19).toLocaleString('es-CO')}</span>
                </div>
                <div className="border-t border-white/20 pt-2 flex justify-between text-white text-lg">
                  <span>Total:</span>
                  <span>${(total * 1.19).toLocaleString('es-CO')} COP</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-purple-200 text-sm">Mesa: {tableNumber || 'No asignada'}</p>
                <p className="text-purple-200 text-sm">Productos: {orderItems.length}</p>
              </div>

              <Button 
                onClick={handleSubmit} 
                className="w-full bg-green-600 hover:bg-green-700"
                disabled={orderItems.length === 0}
              >
                Confirmar Venta
              </Button>

              <Button 
                onClick={onBack} 
                variant="outline"
                className="w-full bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                Cancelar
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
