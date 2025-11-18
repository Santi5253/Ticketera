import { useState } from 'react';
import { Button } from '../ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { ArrowLeft, FileText, Download, Calendar } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface GenerateReportsProps {
  onBack: () => void;
}

export function GenerateReports({ onBack }: GenerateReportsProps) {
  const [reportType, setReportType] = useState('');
  const [period, setPeriod] = useState('');

  const handleGenerate = () => {
    if (!reportType || !period) {
      toast.error('Selecciona el tipo de reporte y período');
      return;
    }
    // Simulación de generación - En producción esto consultaría la base de datos
    toast.success('Reporte generado exitosamente');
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
            <FileText className="w-6 h-6" />
            Generar Reportes
          </CardTitle>
          <CardDescription className="text-purple-200">
            Crea informes detallados sobre las operaciones del negocio
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-white">Tipo de Reporte</label>
              <Select value={reportType} onValueChange={setReportType}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white">
                  <SelectValue placeholder="Selecciona tipo" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ventas">Reporte de Ventas</SelectItem>
                  <SelectItem value="inventario">Reporte de Inventario</SelectItem>
                  <SelectItem value="empleados">Reporte de Empleados</SelectItem>
                  <SelectItem value="eventos">Reporte de Eventos</SelectItem>
                  <SelectItem value="clientes">Reporte de Clientes</SelectItem>
                  <SelectItem value="financiero">Reporte Financiero</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <label className="text-white flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Período
              </label>
              <Select value={period} onValueChange={setPeriod}>
                <SelectTrigger className="bg-white/20 border-white/30 text-white">
                  <SelectValue placeholder="Selecciona período" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="hoy">Hoy</SelectItem>
                  <SelectItem value="semana">Esta Semana</SelectItem>
                  <SelectItem value="mes">Este Mes</SelectItem>
                  <SelectItem value="trimestre">Este Trimestre</SelectItem>
                  <SelectItem value="anio">Este Año</SelectItem>
                  <SelectItem value="personalizado">Personalizado</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Button onClick={handleGenerate} className="bg-pink-600 hover:bg-pink-700">
              <FileText className="w-4 h-4 mr-2" />
              Generar Reporte
            </Button>
            <Button variant="outline" className="bg-white/10 text-white border-white/20 hover:bg-white/20">
              <Download className="w-4 h-4 mr-2" />
              Descargar Excel
            </Button>
          </div>

          <div className="border-t border-white/10 pt-6">
            <h3 className="text-white mb-4">Reportes Recientes</h3>
            <div className="space-y-3">
              {[
                { name: 'Reporte de Ventas - Noviembre 2024', date: '15/11/2024', type: 'PDF' },
                { name: 'Reporte de Inventario - Semana 45', date: '10/11/2024', type: 'Excel' },
                { name: 'Reporte Financiero - Octubre 2024', date: '01/11/2024', type: 'PDF' },
              ].map((report, index) => (
                <div key={index} className="bg-white/5 p-4 rounded-lg flex items-center justify-between hover:bg-white/10 transition-all">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-purple-300" />
                    <div>
                      <p className="text-white">{report.name}</p>
                      <p className="text-purple-200 text-sm">{report.date} - {report.type}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/20">
                    <Download className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
