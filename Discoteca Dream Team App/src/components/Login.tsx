import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Music, Users, Briefcase, Loader2 } from 'lucide-react';
import { User, UserRole } from '../App';
import { login, signup } from '../utils/api';
import { toast } from 'sonner';

interface LoginProps {
  onLogin: (user: User) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [activeTab, setActiveTab] = useState<UserRole>('cliente');
  const [loading, setLoading] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [nombre, setNombre] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // Intentar login con la base de datos SQL
      const result = await login({
        email,
        password,
        rol: activeTab as 'cliente' | 'empleado'
      });

      if (result.success) {
        const userData: User = {
          id: result.user.id,
          name: result.user.nombre,
          email: result.user.email,
          role: result.user.rol
        };
        
        toast.success('¡Bienvenido!');
        onLogin(userData);
      }
    } catch (error) {
      console.error('Error en login:', error);
      // Si falla el login, crear usuario automáticamente para el demo
      toast.info('Usuario no encontrado. Creando cuenta automáticamente...');
      
      try {
        const signupResult = await signup({
          email,
          password,
          nombre: email.split('@')[0],
          rol: activeTab as 'cliente' | 'empleado',
        });

        if (signupResult.success) {
          const userData: User = {
            id: signupResult.user.id,
            name: signupResult.user.nombre,
            email: signupResult.user.email,
            role: signupResult.user.rol
          };
          
          toast.success('¡Cuenta creada! Bienvenido');
          onLogin(userData);
        }
      } catch (signupError) {
        console.error('Error en signup:', signupError);
        toast.error('Error al crear cuenta. Contacta al administrador.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await signup({
        email,
        password,
        nombre,
        rol: activeTab as 'cliente' | 'empleado',
      });

      if (result.success) {
        toast.success('¡Cuenta creada exitosamente!');
        setIsRegistering(false);
        setNombre('');
      }
    } catch (error) {
      console.error('Error en registro:', error);
      toast.error('Error al crear cuenta');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-pink-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo y Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="bg-white/10 backdrop-blur-lg p-4 rounded-full">
              <Music className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-white text-4xl mb-2">DREAM TEAM</h1>
          <p className="text-purple-200">Discoteca & Eventos</p>
        </div>

        <Card className="bg-white/10 backdrop-blur-lg border-white/20">
          <CardHeader>
            <CardTitle className="text-white text-center">Iniciar Sesión</CardTitle>
            <CardDescription className="text-purple-200 text-center">
              Selecciona tu tipo de acceso
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab || 'cliente'} onValueChange={(value) => setActiveTab(value as UserRole)} className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-6">
                <TabsTrigger value="cliente" className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  Cliente
                </TabsTrigger>
                <TabsTrigger value="empleado" className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4" />
                  Empleado
                </TabsTrigger>
              </TabsList>

              <TabsContent value="cliente">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-cliente" className="text-white">Correo Electrónico</Label>
                    <Input
                      id="email-cliente"
                      type="email"
                      placeholder="cliente@ejemplo.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-cliente" className="text-white">Contraseña</Label>
                    <Input
                      id="password-cliente"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700">
                    Acceder como Cliente
                  </Button>
                </form>
              </TabsContent>

              <TabsContent value="empleado">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="email-empleado" className="text-white">Correo Electrónico</Label>
                    <Input
                      id="email-empleado"
                      type="email"
                      placeholder="empleado@dreamteam.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password-empleado" className="text-white">Contraseña</Label>
                    <Input
                      id="password-empleado"
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="bg-white/20 border-white/30 text-white placeholder:text-white/50"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-purple-600 hover:bg-purple-700">
                    Acceder como Empleado
                  </Button>
                </form>
              </TabsContent>
            </Tabs>

            <div className="mt-4 text-center">
              <p className="text-purple-200 text-sm">
                ¿No tienes cuenta?{' '}
                <a href="#" className="text-pink-300 hover:text-pink-200">
                  Regístrate aquí
                </a>
              </p>
            </div>
          </CardContent>
        </Card>

        <p className="text-center text-purple-200/60 text-sm mt-4">
          Demo: usa cualquier email y contraseña para ingresar
        </p>
      </div>
    </div>
  );
}