import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { 
  ShoppingCart, 
  CreditCard, 
  BarChart3, 
  FileText, 
  Package, 
  Users, 
  DollarSign, 
  LogOut,
  TrendingUp,
  Clock
} from 'lucide-react';
import { User } from '../App';
import { RegisterSale } from './employee/RegisterSale';
import { GeneratePayments } from './employee/GeneratePayments';
import { DashboardKPIs } from './employee/DashboardKPIs';
import { GenerateReports } from './employee/GenerateReports';
import { InventoryManagement } from './employee/InventoryManagement';
import { EmployeePerformance } from './employee/EmployeePerformance';
import { PriceConfiguration } from './employee/PriceConfiguration';

interface EmployeeDashboardProps {
  user: User;
  onLogout: () => void;
}

type EmployeeView = 'home' | 'registersale' | 'payments' | 'kpis' | 'reports' | 'inventory' | 'performance' | 'prices';

export function EmployeeDashboard({ user, onLogout }: EmployeeDashboardProps) {
  const [currentView, setCurrentView] = useState<EmployeeView>('home');

  const renderView = () => {
    switch (currentView) {
      case 'registersale':
        return <RegisterSale onBack={() => setCurrentView('home')} />;
      case 'payments':
        return <GeneratePayments onBack={() => setCurrentView('home')} />;
      case 'kpis':
        return <DashboardKPIs onBack={() => setCurrentView('home')} />;
      case 'reports':
        return <GenerateReports onBack={() => setCurrentView('home')} />;
      case 'inventory':
        return <InventoryManagement onBack={() => setCurrentView('home')} />;
      case 'performance':
        return <EmployeePerformance onBack={() => setCurrentView('home')} />;
      case 'prices':
        return <PriceConfiguration onBack={() => setCurrentView('home')} />;
      default:
        return (
          <div className="max-w-7xl mx-auto p-6 space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-white text-3xl">Panel de Empleado</h1>
                <p className="text-purple-200">Dream Team - Sistema de Gestión</p>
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

            {/* KPIs Rápidos */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-white/20 backdrop-blur-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-green-200 text-sm">Ventas Hoy</p>
                      <p className="text-white text-2xl">$12,450</p>
                    </div>
                    <DollarSign className="w-8 h-8 text-green-300" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <TrendingUp className="w-4 h-4 text-green-300" />
                    <span className="text-green-300 text-sm">+23% vs ayer</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-white/20 backdrop-blur-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-200 text-sm">Clientes Activos</p>
                      <p className="text-white text-2xl">87</p>
                    </div>
                    <Users className="w-8 h-8 text-blue-300" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <Clock className="w-4 h-4 text-blue-300" />
                    <span className="text-blue-300 text-sm">En el local ahora</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-white/20 backdrop-blur-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-purple-200 text-sm">Mesas Ocupadas</p>
                      <p className="text-white text-2xl">12/15</p>
                    </div>
                    <Package className="w-8 h-8 text-purple-300" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-purple-300 text-sm">80% ocupación</span>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-500/20 to-orange-600/20 border-white/20 backdrop-blur-lg">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-orange-200 text-sm">Órdenes Pendientes</p>
                      <p className="text-white text-2xl">8</p>
                    </div>
                    <ShoppingCart className="w-8 h-8 text-orange-300" />
                  </div>
                  <div className="flex items-center gap-1 mt-2">
                    <span className="text-orange-300 text-sm">Requieren atención</span>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Operaciones */}
            <div>
              <h2 className="text-white text-xl mb-4">Operaciones del Día</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('registersale')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-green-500/20 p-3 rounded-lg group-hover:bg-green-500/30 transition-colors">
                        <ShoppingCart className="w-6 h-6 text-green-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Registrar Venta</CardTitle>
                        <CardDescription className="text-purple-200">
                          Nueva orden o consumo
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('payments')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-blue-500/20 p-3 rounded-lg group-hover:bg-blue-500/30 transition-colors">
                        <CreditCard className="w-6 h-6 text-blue-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Generar Pagos</CardTitle>
                        <CardDescription className="text-purple-200">
                          Procesar cobros
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('inventory')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-purple-500/20 p-3 rounded-lg group-hover:bg-purple-500/30 transition-colors">
                        <Package className="w-6 h-6 text-purple-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Gestionar Inventario</CardTitle>
                        <CardDescription className="text-purple-200">
                          Control de stock
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </div>

            {/* Análisis y Reportes */}
            <div>
              <h2 className="text-white text-xl mb-4">Análisis y Reportes</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('kpis')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-pink-500/20 p-3 rounded-lg group-hover:bg-pink-500/30 transition-colors">
                        <BarChart3 className="w-6 h-6 text-pink-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Dashboard KPIs</CardTitle>
                        <CardDescription className="text-purple-200">
                          Métricas clave
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('reports')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-yellow-500/20 p-3 rounded-lg group-hover:bg-yellow-500/30 transition-colors">
                        <FileText className="w-6 h-6 text-yellow-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Generar Reportes</CardTitle>
                        <CardDescription className="text-purple-200">
                          Informes y estadísticas
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('performance')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-teal-500/20 p-3 rounded-lg group-hover:bg-teal-500/30 transition-colors">
                        <Users className="w-6 h-6 text-teal-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Desempeño Empleados</CardTitle>
                        <CardDescription className="text-purple-200">
                          Evaluación de personal
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>

                <Card 
                  className="bg-white/10 backdrop-blur-lg border-white/20 hover:bg-white/20 transition-all cursor-pointer group"
                  onClick={() => setCurrentView('prices')}
                >
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className="bg-red-500/20 p-3 rounded-lg group-hover:bg-red-500/30 transition-colors">
                        <DollarSign className="w-6 h-6 text-red-300" />
                      </div>
                      <div>
                        <CardTitle className="text-white">Configurar Precios</CardTitle>
                        <CardDescription className="text-purple-200">
                          Gestión de tarifas
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                </Card>
              </div>
            </div>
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
