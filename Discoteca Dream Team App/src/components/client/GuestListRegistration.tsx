import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, Calendar, Users, Check } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { registrarListaInvitados } from '../../utils/api';

interface GuestListRegistrationProps {
  onBack: () => void;
  userId: string;
}

export function GuestListRegistration({ onBack, userId }: GuestListRegistrationProps) {
  const [formData, setFormData] = useState({
    event: '',
    guests: '1',
    date: '',
    name: '',
    phone: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Guardar en la base de datos SQL
      const result = await registrarListaInvitados({
        usuario_id: userId,
        evento: formData.event,
        fecha_evento: formData.date,
        numero_invitados: parseInt(formData.guests),
        nombre_contacto: formData.name,
        telefono_contacto: formData.phone
      });

      if (result.success) {
        toast.success('¡Registro exitoso! Te has agregado a la lista de invitados');
        setTimeout(() => onBack(), 2000);
      }
    } catch (error) {
      console.error('Error al registrar en lista:', error);
      toast.error('Error al registrar. Intenta nuevamente.');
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
            <Users className="w-6 h-6" />
            Registrarse en Lista de Invitados
          </CardTitle>
          <CardDescription className="text-purple-200">
            Asegura tu entrada a los eventos más exclusivos
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="event" className="text-white">Evento</Label>
                <Select value={formData.event} onValueChange={(value) => setFormData({...formData, event: value})}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue placeholder="Selecciona un evento" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="reggaeton">Noche de Reguetón - Viernes 22 Nov</SelectItem>
                    <SelectItem value="electronica">Fiesta Electrónica - Sábado 23 Nov</SelectItem>
                    <SelectItem value="latin">Latin Night - Viernes 29 Nov</SelectItem>
                    <SelectItem value="halloween">Especial Fin de Mes - Sábado 30 Nov</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-white">Fecha del Evento</Label>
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
                <Label htmlFor="name" className="text-white">Nombre Completo</Label>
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
                <Label htmlFor="phone" className="text-white">Teléfono</Label>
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

              <div className="space-y-2">
                <Label htmlFor="guests" className="text-white">Número de Invitados</Label>
                <Select value={formData.guests} onValueChange={(value) => setFormData({...formData, guests: value})}>
                  <SelectTrigger className="bg-white/20 border-white/30 text-white">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {[1,2,3,4,5,6,7,8,9,10].map(num => (
                      <SelectItem key={num} value={num.toString()}>{num} {num === 1 ? 'persona' : 'personas'}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="bg-purple-500/20 p-4 rounded-lg border border-purple-400/30">
              <h3 className="text-white mb-2 flex items-center gap-2">
                <Check className="w-5 h-5 text-green-400" />
                Beneficios de la Lista de Invitados
              </h3>
              <ul className="text-purple-200 space-y-1 ml-7">
                <li>• Entrada sin fila de espera</li>
                <li>• Descuento especial en cover</li>
                <li>• Bienvenida con shot de cortesía</li>
                <li>• Notificaciones de eventos exclusivos</li>
              </ul>
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="flex-1 bg-pink-600 hover:bg-pink-700">
                Confirmar Registro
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