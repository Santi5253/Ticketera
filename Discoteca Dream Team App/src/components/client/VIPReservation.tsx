import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Textarea } from '../ui/textarea';
import { ArrowLeft, Wine, Calendar, Users, DollarSign } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { crearReserva } from '../../utils/api';

interface VIPReservationProps {
  onBack: () => void;
  userId: string;
}

const tables = [
  { id: '1', name: 'Mesa VIP #1 - Zona Principal', capacity: 6, price: 500000 },
  { id: '2', name: 'Mesa VIP #2 - Zona Principal', capacity: 8, price: 650000 },
  { id: '3', name: 'Mesa VIP #3 - Zona Premium', capacity: 10, price: 800000 },
  { id: '4', name: 'Mesa VIP #4 - Terraza', capacity: 6, price: 550000 },
  { id: '5', name: 'Mesa VIP #5 - Terraza', capacity: 8, price: 700000 },
];

export function VIPReservation({ onBack, userId }: VIPReservationProps) {
  const [formData, setFormData] = useState({
    table: '',
    date: '',
    time: '',
    guests: '1',
    name: '',
    phone: '',
    notes: ''
  });

  const selectedTable = tables.find(t => t.id === formData.table);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Guardar en la base de datos SQL
      const result = await crearReserva({
        usuario_id: userId,
        mesa: selectedTable?.name || '',
        fecha: formData.date,
        hora: formData.time,
        numero_personas: parseInt(formData.guests),
        total: selectedTable?.price,
        notas: formData.notes
      });

      if (result.success) {
        toast.success('¡Reserva confirmada! Recibirás un correo con los detalles');
        setTimeout(() => onBack(), 2000);
      }
    } catch (error) {
      console.error('Error al crear reserva:', error);
      toast.error('Error al crear la reserva. Intenta nuevamente.');
    }
  };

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
            <Wine className="w-6 h-6" />
            Reservar Mesa VIP
          </CardTitle>
          <CardDescription className="text-purple-200">
            Disfruta de una experiencia exclusiva con servicio premium
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="table" className="text-white">Selecciona tu Mesa</Label>
                <Select value={formData.table} onValueChange={(value) => setFormData({...formData, table: value})}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Elige una mesa VIP" />
                  </SelectTrigger>
                  <SelectContent>
                    {tables.map(table => (
                      <SelectItem key={table.id} value={table.id}>
                        {table.name} - Hasta {table.capacity} personas - ${table.price.toLocaleString('es-CO')} COP
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedTable && (
                <div className="md:col-span-2 bg-gradient-to-r from-yellow-500/20 to-pink-500/20 p-4 rounded-lg border border-yellow-400/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-white">Mesa seleccionada: {selectedTable.name}</p>
                      <p className="text-purple-200 text-sm">Capacidad: {selectedTable.capacity} personas</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white flex items-center gap-1">
                        <DollarSign className="w-4 h-4" />
                        ${selectedTable.price.toLocaleString('es-CO')} COP
                      </p>
                      <p className="text-purple-200 text-sm">Incluye botella premium</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="date" className="text-white flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  Fecha
                </Label>
                <Input
                  id="date"
                  type="date"
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-white">Hora de Llegada</Label>
                <Select value={formData.time} onValueChange={(value) => setFormData({...formData, time: value})}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona hora" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="21:00">9:00 PM</SelectItem>
                    <SelectItem value="22:00">10:00 PM</SelectItem>
                    <SelectItem value="23:00">11:00 PM</SelectItem>
                    <SelectItem value="00:00">12:00 AM</SelectItem>
                    <SelectItem value="01:00">1:00 AM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="guests" className="text-white flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Número de Personas
                </Label>
                <Select value={formData.guests} onValueChange={(value) => setFormData({...formData, guests: value})}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8,9,10,12,15].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'persona' : 'personas'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="name" className="text-white">Nombre para la Reserva</Label>
                <Input
                  id="name"
                  type="text"
                  placeholder="Tu nombre"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">Teléfono de Contacto</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="+57 300 123 4567"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <Label htmlFor="notes" className="text-white">Solicitudes Especiales (Opcional)</Label>
                <Textarea
                  id="notes"
                  placeholder="Ej: Celebración de cumpleaños, preferencia de bebidas, etc."
                  value={formData.notes}
                  onChange={(e) => setFormData({...formData, notes: e.target.value})}
                  className="bg-white/20 border-white/30 text-white placeholder:text-white/50 min-h-20"
                />
              </div>
            </div>

            <div className="bg-pink-500/20 p-4 rounded-lg border border-pink-400/30">
              <h3 className="text-white mb-2">✨ Beneficios Mesa VIP</h3>
              <ul className="text-purple-200 space-y-1 ml-4">
                <li>• Botella premium incluida (según el paquete)</li>
                <li>• Servicio de mesero dedicado</li>
                <li>• Ubicación privilegiada</li>
                <li>• Entrada prioritaria</li>
                <li>• Mixers y hielo ilimitado</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="flex-1 bg-pink-600 hover:bg-pink-700">
                Confirmar Reserva
              </Button>
              <Button type="button" variant="outline" onClick={onBack} className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                Cancelar
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}