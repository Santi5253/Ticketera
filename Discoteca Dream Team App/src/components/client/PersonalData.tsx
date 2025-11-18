import { useState } from 'react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, UserCircle, Mail, Phone, MapPin } from 'lucide-react';
import { User } from '../../App';
import { toast } from 'sonner@2.0.3';

interface PersonalDataProps {
  user: User;
  onBack: () => void;
}

export function PersonalData({ user, onBack }: PersonalDataProps) {
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: '+57 300 123 4567',
    address: 'Calle 123 #45-67',
    city: 'Bogotá',
    birthdate: '1995-06-15'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulación de actualización - En producción esto actualizaría la base de datos
    toast.success('Datos actualizados correctamente');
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
            <UserCircle className="w-6 h-6" />
            Actualizar Datos Personales
          </CardTitle>
          <CardDescription className="text-purple-200">
            Mantén tu información actualizada para recibir mejores beneficios
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="flex items-center gap-4 p-4 bg-white/5 rounded-lg">
              <div className="bg-pink-500/20 p-3 rounded-full">
                <UserCircle className="w-12 h-12 text-pink-300" />
              </div>
              <div>
                <p className="text-white">ID de Usuario: {user.id}</p>
                <p className="text-purple-200 text-sm">Miembro desde Noviembre 2024</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="text-white flex items-center gap-2">
                  <UserCircle className="w-4 h-4" />
                  Nombre Completo
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white flex items-center gap-2">
                  <Mail className="w-4 h-4" />
                  Correo Electrónico
                </Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white flex items-center gap-2">
                  <Phone className="w-4 h-4" />
                  Teléfono
                </Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="birthdate" className="text-white">Fecha de Nacimiento</Label>
                <Input
                  id="birthdate"
                  type="date"
                  value={formData.birthdate}
                  onChange={(e) => setFormData({...formData, birthdate: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address" className="text-white flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  Dirección
                </Label>
                <Input
                  id="address"
                  type="text"
                  value={formData.address}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="city" className="text-white">Ciudad</Label>
                <Input
                  id="city"
                  type="text"
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  className="bg-white/20 border-white/30 text-white"
                />
              </div>
            </div>

            <div className="bg-yellow-500/20 p-4 rounded-lg border border-yellow-400/30">
              <p className="text-yellow-200 text-sm">
                💡 <strong>Tip:</strong> Mantener tus datos actualizados te permite recibir ofertas personalizadas y notificaciones de eventos que te interesan.
              </p>
            </div>

            <div className="flex gap-3">
              <Button type="submit" className="flex-1 bg-pink-600 hover:bg-pink-700">
                Guardar Cambios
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
