import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { ArrowLeft, TrendingUp, TrendingDown, DollarSign, Users, ShoppingCart, Clock } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

interface DashboardKPIsProps {
  onBack: () => void;
}

const salesData = [
  { day: 'Lun', ventas: 8500 },
  { day: 'Mar', ventas: 9200 },
  { day: 'Mié', ventas: 11000 },
  { day: 'Jue', ventas: 10500 },
  { day: 'Vie', ventas: 18500 },
  { day: 'Sáb', ventas: 22000 },
  { day: 'Dom', ventas: 15000 },
];

const productData = [
  { name: 'Cervezas', value: 35 },
  { name: 'Cócteles', value: 25 },
  { name: 'Licores Premium', value: 30 },
  { name: 'Otros', value: 10 },
];

const COLORS = ['#ec4899', '#a855f7', '#3b82f6', '#10b981'];

export function DashboardKPIs({ onBack }: DashboardKPIsProps) {
  return (
    <div className="max-w-7xl mx-auto p-6">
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
          <h1 className="text-white text-3xl mb-2">Dashboard de KPIs</h1>
          <p className="text-purple-200">Métricas clave del rendimiento del negocio</p>
        </div>

        {/* KPIs Principales */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-green-500/20 to-green-600/20 border-white/20 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <DollarSign className="w-8 h-8 text-green-300" />
                <div className="flex items-center gap-1 text-green-300">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+23%</span>
                </div>
              </div>
              <p className="text-green-200 text-sm">Ingresos del Mes</p>
              <p className="text-white text-2xl">$94.5M COP</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 border-white/20 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Users className="w-8 h-8 text-blue-300" />
                <div className="flex items-center gap-1 text-blue-300">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+15%</span>
                </div>
              </div>
              <p className="text-blue-200 text-sm">Clientes Totales</p>
              <p className="text-white text-2xl">3,547</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-purple-500/20 to-purple-600/20 border-white/20 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <ShoppingCart className="w-8 h-8 text-purple-300" />
                <div className="flex items-center gap-1 text-red-300">
                  <TrendingDown className="w-4 h-4" />
                  <span className="text-sm">-5%</span>
                </div>
              </div>
              <p className="text-purple-200 text-sm">Ticket Promedio</p>
              <p className="text-white text-2xl">$186K</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-br from-pink-500/20 to-pink-600/20 border-white/20 backdrop-blur-lg">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <Clock className="w-8 h-8 text-pink-300" />
                <div className="flex items-center gap-1 text-pink-300">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm">+8%</span>
                </div>
              </div>
              <p className="text-pink-200 text-sm">Ocupación Promedio</p>
              <p className="text-white text-2xl">78%</p>
            </CardContent>
          </Card>
        </div>

        {/* Gráficos */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Ventas de la Semana</CardTitle>
              <CardDescription className="text-purple-200">
                Ingresos diarios (en miles de COP)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff20" />
                  <XAxis dataKey="day" stroke="#e9d5ff" />
                  <YAxis stroke="#e9d5ff" />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f1f1f', border: '1px solid #ffffff30' }}
                    labelStyle={{ color: '#e9d5ff' }}
                  />
                  <Bar dataKey="ventas" fill="#ec4899" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Distribución de Ventas por Producto</CardTitle>
              <CardDescription className="text-purple-200">
                Participación por categoría
              </CardDescription>
            </CardHeader>
            <CardContent className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={productData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {productData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1f1f1f', border: '1px solid #ffffff30' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Métricas Adicionales */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Eventos del Mes</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Total eventos:</span>
                  <span className="text-white text-xl">12</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Asistencia promedio:</span>
                  <span className="text-white text-xl">285</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Mejor evento:</span>
                  <span className="text-white text-sm">Noche Electrónica</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Mesas VIP</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Reservas totales:</span>
                  <span className="text-white text-xl">87</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Ocupación promedio:</span>
                  <span className="text-white text-xl">82%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Ingreso promedio:</span>
                  <span className="text-white text-sm">$650K</span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white/10 backdrop-blur-lg border-white/20">
            <CardHeader>
              <CardTitle className="text-white">Satisfacción</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Rating promedio:</span>
                  <span className="text-white text-xl">4.7/5</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">Reseñas positivas:</span>
                  <span className="text-white text-xl">94%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-purple-200">NPS:</span>
                  <span className="text-white text-xl">72</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
