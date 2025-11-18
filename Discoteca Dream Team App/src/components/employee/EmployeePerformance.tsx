import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, Users, Star, TrendingUp, Award } from 'lucide-react';

interface EmployeePerformanceProps {
  onBack: () => void;
}

const employees = [
  { id: '1', name: 'Carlos Rodríguez', role: 'Bartender', sales: 15200000, rating: 4.8, shifts: 22 },
  { id: '2', name: 'María González', role: 'Mesera VIP', sales: 18500000, rating: 4.9, shifts: 24 },
  { id: '3', name: 'Juan Pérez', role: 'Bartender', sales: 12800000, rating: 4.6, shifts: 20 },
  { id: '4', name: 'Ana Martínez', role: 'Mesera', sales: 10500000, rating: 4.7, shifts: 21 },
  { id: '5', name: 'Luis Sánchez', role: 'DJ', sales: 0, rating: 4.9, shifts: 8 },
];

export function EmployeePerformance({ onBack }: EmployeePerformanceProps) {
  const topPerformer = employees.reduce((prev, current) => 
    (prev.sales > current.sales) ? prev : current
  );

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
        <div>
          <h1 className="text-white text-3xl flex items-center gap-2">
            <Users className="w-8 h-8" />
            Desempeño de Empleados
          </h1>
          <p className="text-purple-200">Evaluación y métricas del equipo</p>
        </div>

        {/* Empleado Destacado */}
        <Card className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border-yellow-400/30 backdrop-blur-lg">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <div className="bg-yellow-500/20 p-4 rounded-full">
                <Award className="w-8 h-8 text-yellow-300" />
              </div>
              <div className="flex-1">
                <p className="text-yellow-200 text-sm">🏆 Empleado del Mes</p>
                <h3 className="text-white text-2xl">{topPerformer.name}</h3>
                <p className="text-yellow-200">{topPerformer.role} - ${topPerformer.sales.toLocaleString('es-CO')} en ventas</p>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-1 text-yellow-300">
                  <Star className="w-5 h-5 fill-current" />
                  <span className="text-2xl">{topPerformer.rating}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Lista de Empleados */}
        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader>
            <CardTitle className="text-white">Equipo de Trabajo</CardTitle>
            <CardDescription className="text-purple-200">
              Rendimiento individual del personal
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {employees.map(employee => (
                <div 
                  key={employee.id}
                  className="bg-white/5 p-4 rounded-lg hover:bg-white/10 transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3">
                        <div className="bg-purple-500/20 w-12 h-12 rounded-full flex items-center justify-center">
                          <span className="text-white text-lg">{employee.name.charAt(0)}</span>
                        </div>
                        <div>
                          <p className="text-white">{employee.name}</p>
                          <p className="text-purple-200 text-sm">{employee.role}</p>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center gap-8">
                      {employee.sales > 0 && (
                        <div className="text-right">
                          <p className="text-purple-200 text-sm">Ventas</p>
                          <p className="text-white">${(employee.sales / 1000000).toFixed(1)}M</p>
                        </div>
                      )}
                      
                      <div className="text-right">
                        <p className="text-purple-200 text-sm">Turnos</p>
                        <p className="text-white">{employee.shifts}</p>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-400 fill-current" />
                        <span className="text-white">{employee.rating}</span>
                      </div>
                      
                      <Button 
                        size="sm" 
                        variant="outline"
                        className="bg-white/10 text-white border-white/20 hover:bg-white/20"
                      >
                        Ver Detalles
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Métricas del Equipo */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Total Empleados</p>
                  <p className="text-white text-2xl">{employees.length}</p>
                </div>
                <Users className="w-8 h-8 text-purple-300" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Rating Promedio</p>
                  <p className="text-white text-2xl">
                    {(employees.reduce((sum, e) => sum + e.rating, 0) / employees.length).toFixed(1)}
                  </p>
                </div>
                <Star className="w-8 h-8 text-yellow-400 fill-current" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-purple-200 text-sm">Ventas Totales</p>
                  <p className="text-white text-2xl">
                    ${(employees.reduce((sum, e) => sum + e.sales, 0) / 1000000).toFixed(1)}M
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-green-400" />
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
