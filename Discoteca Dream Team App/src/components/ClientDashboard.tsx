import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Calendar, Users, Wine, Search, UserCircle, LogOut, PartyPopper, Clock } from 'lucide-react';
import { User } from '../App';
import { GuestListRegistration } from './client/GuestListRegistration';
import { PersonalData } from './client/PersonalData';
import { VIPReservation } from './client/VIPReservation';
import { AvailabilityCheck } from './client/AvailabilityCheck';

interface ClientDashboardProps {
  user: User;
  onLogout: () => void;
}

type ClientView = 'home' | 'guestlist' | 'personaldata' | 'vipreservation' | 'availability';

export function ClientDashboard({ user, onLogout }: ClientDashboardProps) {
  const [currentView, setCurrentView] = useState<ClientView>('home');

  const renderView = () => {
    switch (currentView) {
      case 'guestlist':
        return <GuestListRegistration onBack={() => setCurrentView('home')} userId={user.id} />;
      case 'personaldata':
        return <PersonalData user={user} onBack={() => setCurrentView('home')} />;
      case 'vipreservation':
        return <VIPReservation onBack={() => setCurrentView('home')} userId={user.id} />;
      case 'availability':
        return <AvailabilityCheck onBack={() => setCurrentView('home')} />;
      default:
        return (
          <div className="max-w-6xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-white text-3xl">Bienvenido, {user.name}</h1>
                <p className="text-purple-200">Panel de Cliente - Dream Team</p>
              </div>
              <Button 
                onClick={onLogout} 
                variant="outline" 
                className="bg-white/10 text-white border-white/20 hover:bg-white/20"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Cerrar Sesión
              </Button>
            </div>

            {/* Próximo Evento Destacado */}
            <Card className="bg-gradient-to-r from-pink-500/20 to-purple-500/20 border-white/20 backdrop-blur-lg">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-4 rounded-lg">
                    <PartyPopper className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-white text-xl">Evento Especial: Noche de Reguetón</h3>
                    <p className="text-purple-200">Viernes 22 de Noviembre - 10:00 PM</p>
                  </div>
                  <Button className="bg-pink-600 hover:bg-pink-700">
                    Ver Detalles
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Opciones Principales */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card 
                className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                onClick={() => setCurrentView('guestlist')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-pink-500/20 p-3 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                      <Users className="w-6 h-6 text-pink-300" />
                    </div>
                    <div>
                      <CardTitle className="text-white">Registrarse en Lista de Invitados</CardTitle>
                      <CardDescription className="text-purple-200">
                        Asegura tu entrada a los eventos
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card 
                className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                onClick={() => setCurrentView('personaldata')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-purple-500/20 p-3 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                      <UserCircle className="w-6 h-6 text-purple-300" />
                    </div>
                    <div>
                      <CardTitle className="text-white">Actualizar Datos Personales</CardTitle>
                      <CardDescription className="text-purple-200">
                        Mantén tu información al día
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card 
                className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                onClick={() => setCurrentView('vipreservation')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-yellow-500/20 p-3 rounded-lg group-hover:bg-yellow-500/30 transition-colors">
                      <Wine className="w-6 h-6 text-yellow-300" />
                    </div>
                    <div>
                      <CardTitle className="text-white">Realizar Reserva Mesa VIP</CardTitle>
                      <CardDescription className="text-purple-200">
                        Reserva tu espacio exclusivo
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>

              <Card 
                className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                onClick={() => setCurrentView('availability')}
              >
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-blue-500/20 p-3 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                      <Search className="w-6 h-6 text-blue-300" />
                    </div>
                    <div>
                      <CardTitle className="text-white">Consultar Disponibilidad</CardTitle>
                      <CardDescription className="text-purple-200">
                        Verifica mesas y eventos disponibles
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </div>

            {/* Mis Reservas */}
            <Card className="bg-white/10 backdrop-blur-lg border-white/20">
              <CardHeader>
                <CardTitle className="text-white">Mis Reservas Activas</CardTitle>
                <CardDescription className="text-purple-200">
                  Reservas confirmadas y próximas
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="bg-white/5 p-4 rounded-lg flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-pink-300" />
                      <div>
                        <p className="text-white">Mesa VIP #3 - Zona Premium</p>
                        <p className="text-purple-200 text-sm">Sábado 23 Nov - 11:00 PM - 6 personas</p>
                      </div>
                    </div>
                    <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
                      Ver Detalles
                    </Button>
                  </div>
                  <div className="text-center py-4 text-purple-200">
                    <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                    <p>No tienes más reservas activas</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen">
      {renderView()}
    </div>
  );
}