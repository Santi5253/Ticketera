import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, CreditCard, DollarSign, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface GeneratePaymentsProps {
  onBack: () => void;
}

const pendingOrders = [
  { id: '1', table: 'Mesa VIP #3', amount: 850000, items: 8, time: '22:45' },
  { id: '2', table: 'Mesa VIP #1', amount: 620000, items: 5, time: '23:15' },
  { id: '3', table: 'Barra - Cliente #7', amount: 45000, items: 2, time: '23:50' },
  { id: '4', table: 'Mesa VIP #5', amount: 1200000, items: 12, time: '00:20' },
];

export function GeneratePayments({ onBack }: GeneratePaymentsProps) {
  const [selectedOrder, setSelectedOrder] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');

  const order = pendingOrders.find(o => o.id === selectedOrder);

  const handlePayment = () => {
    if (!selectedOrder || !paymentMethod) {
      toast.error('Selecciona una orden y método de pago');
      return;
    }
    // Simulación de procesamiento - En producción esto actualizaría la base de datos
    toast.success('Pago procesado exitosamente');
    setSelectedOrder('');
    setPaymentMethod('');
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
                <CreditCard className="w-6 h-6" />
                Generar Pagos
              </CardTitle>
              <CardDescription className="text-purple-200">
                Procesa los cobros de las mesas y órdenes pendientes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="text-white mb-3">Órdenes Pendientes de Pago</h3>
                <div className="space-y-2">
                  {pendingOrders.map(order => (
                    <div 
                      key={order.id}
                      className={`bg-white/5 p-4 rounded-lg cursor-pointer transition-all ${
                        selectedOrder === order.id ? 'bg-pink-500/20 border border-pink-400/50' : 'hover:bg-white/10'
                      }`}
                      onClick={() => setSelectedOrder(order.id)}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-white">{order.table}</p>
                          <p className="text-purple-200 text-sm">
                            {order.items} productos - Hora: {order.time}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-white text-lg">${order.amount.toLocaleString('es-CO')}</p>
                          <p className="text-purple-200 text-sm">COP</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {order && (
                <div className="border-t border-white/10 pt-4">
                  <h3 className="text-white mb-3">Método de Pago</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { id: 'efectivo', name: 'Efectivo', icon: '💵' },
                      { id: 'tarjeta', name: 'Tarjeta', icon: '💳' },
                      { id: 'transferencia', name: 'Transferencia', icon: '📱' },
                      { id: 'mixto', name: 'Mixto', icon: '💰' },
                    ].map(method => (
                      <button
                        key={method.id}
                        onClick={() => setPaymentMethod(method.id)}
                        className={`p-4 rounded-lg text-center transition-all ${
                          paymentMethod === method.id
                            ? 'bg-green-500/30 border-2 border-green-400'
                            : 'bg-white/5 border border-white/20 hover:bg-white/10'
                        }`}
                      >
                        <div className="text-2xl mb-1">{method.icon}</div>
                        <p className="text-white text-sm">{method.name}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="lg:col-span-1">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20 sticky top-6">
            <CardHeader>
              <CardTitle className="text-white">Resumen de Pago</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order ? (
                <>
                  <div className="space-y-2">
                    <div className="flex justify-between text-purple-200">
                      <span>Mesa/Ubicación:</span>
                      <span className="text-white">{order.table}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Productos:</span>
                      <span className="text-white">{order.items}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Hora orden:</span>
                      <span className="text-white">{order.time}</span>
                    </div>
                  </div>

                  <div className="border-t border-white/20 pt-3 space-y-2">
                    <div className="flex justify-between text-purple-200">
                      <span>Subtotal:</span>
                      <span>${(order.amount / 1.19).toFixed(0).toLocaleString('es-CO')}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>IVA (19%):</span>
                      <span>${(order.amount - order.amount / 1.19).toFixed(0).toLocaleString('es-CO')}</span>
                    </div>
                    <div className="flex justify-between text-purple-200">
                      <span>Propina sugerida (10%):</span>
                      <span>${(order.amount * 0.1).toFixed(0).toLocaleString('es-CO')}</span>
                    </div>
                    <div className="border-t border-white/20 pt-2 flex justify-between text-white text-lg">
                      <span>Total:</span>
                      <span>${order.amount.toLocaleString('es-CO')} COP</span>
                    </div>
                  </div>

                  {paymentMethod && (
                    <div className="bg-green-500/20 p-3 rounded-lg border border-green-400/30">
                      <p className="text-green-300 text-sm flex items-center gap-2">
                        <Check className="w-4 h-4" />
                        Método: {paymentMethod === 'efectivo' ? 'Efectivo' : paymentMethod === 'tarjeta' ? 'Tarjeta' : paymentMethod === 'transferencia' ? 'Transferencia' : 'Mixto'}
                      </p>
                    </div>
                  )}

                  <Button 
                    onClick={handlePayment}
                    className="w-full bg-green-600 hover:bg-green-700"
                    disabled={!paymentMethod}
                  >
                    <DollarSign className="w-4 h-4 mr-2" />
                    Procesar Pago
                  </Button>
                </>
              ) : (
                <div className="text-center py-8 text-purple-200">
                  <CreditCard className="w-12 h-12 mx-auto opacity-50 mb-2" />
                  <p>Selecciona una orden para procesar el pago</p>
                </div>
              )}

              <Button 
                onClick={onBack} 
                variant="outline"
                className="w-full bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                Volver
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
