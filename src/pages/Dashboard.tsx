import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { dashboardApi } from '@/lib/api';
import { DashboardData } from '@/types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { BookOpen, TrendingUp, AlertCircle, LogOut, Sparkles } from 'lucide-react';
import { toast } from 'sonner';

const Dashboard = () => {
  const navigate = useNavigate();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const userName = localStorage.getItem('userName') || 'Estudiante';

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId) {
        navigate('/');
        return;
      }

      // Mock data para el dashboard
      setTimeout(() => {
        const mockData: DashboardData = {
          user_id: userId,
          nombre: userName,
          competencias: [
            { id: 'comp_1', nombre: 'Álgebra' },
            { id: 'comp_2', nombre: 'Geometría' },
            { id: 'comp_3', nombre: 'Aritmética' },
            { id: 'comp_4', nombre: 'Estadística' },
            { id: 'comp_5', nombre: 'Trigonometría' },
            { id: 'comp_6', nombre: 'Cálculo' }
          ],
          progreso_general: 68,
          notas_recientes: [
            { id: 'clase_101', nombre_clase: 'Ecuaciones Lineales', nota: 18 },
            { id: 'clase_102', nombre_clase: 'Polinomios', nota: 15 },
            { id: 'clase_103', nombre_clase: 'Fracciones', nota: 12 },
            { id: 'clase_104', nombre_clase: 'Geometría Básica', nota: 16 }
          ],
          cursos_a_reforzar: [
            'Fracciones Algebraicas',
            'Trigonometría Básica',
            'Factorización'
          ]
        };
        setData(mockData);
        setIsLoading(false);
      }, 600);
    } catch (error) {
      toast.error('Error al cargar el dashboard');
      console.error('Dashboard error:', error);
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
    toast.success('Sesión cerrada correctamente');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse-glow" />
          <p className="text-muted-foreground">Cargando tu progreso...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const chartData = data.notas_recientes.map(nota => ({
    name: nota.nombre_clase.split(' ').slice(0, 2).join(' '),
    nota: nota.nota
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-2">
              ¡Hola, {userName}! 👋
            </h1>
            <p className="text-muted-foreground text-lg">Bienvenido de nuevo a tu espacio de aprendizaje</p>
          </div>
          <Button variant="outline" onClick={handleLogout} className="gap-2">
            <LogOut className="w-4 h-4" />
            Cerrar Sesión
          </Button>
        </div>

        {/* Progress Card */}
        <Card className="bg-gradient-to-r from-primary/10 to-primary-glow/10 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Progreso General
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="font-medium">Completado</span>
                <span className="text-primary font-bold">{data.progreso_general}%</span>
              </div>
              <Progress value={data.progreso_general} className="h-3" />
            </div>
            <p className="text-sm text-muted-foreground">
              ¡Vas muy bien! Sigue así para dominar todas tus competencias.
            </p>
          </CardContent>
        </Card>

        {/* Competencias */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-accent" />
              Tus Competencias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {data.competencias.map((comp) => (
                <Button
                  key={comp.id}
                  variant="outline"
                  className="h-auto py-4 hover:bg-primary/5 hover:border-primary transition-all"
                  onClick={() => navigate(`/clase/${comp.id}`)}
                >
                  <span className="font-semibold">{comp.nombre}</span>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Notas Recientes */}
          <Card>
            <CardHeader>
              <CardTitle>Notas Recientes</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" className="opacity-30" />
                  <XAxis dataKey="name" className="text-xs" />
                  <YAxis domain={[0, 20]} />
                  <Tooltip 
                    contentStyle={{ 
                      background: 'hsl(var(--card))',
                      border: '1px solid hsl(var(--border))',
                      borderRadius: '8px'
                    }}
                  />
                  <Bar dataKey="nota" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {data.notas_recientes.map((nota) => (
                  <div key={nota.id} className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">{nota.nombre_clase}</span>
                    <Badge 
                      variant={nota.nota >= 14 ? "default" : "secondary"}
                      className={nota.nota >= 14 ? "bg-success text-success-foreground" : ""}
                    >
                      {nota.nota}/20
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Cursos a Reforzar */}
          <Card className="border-accent/30">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle className="w-5 h-5 text-accent" />
                Áreas a Reforzar
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                LUMI recomienda practicar estos temas:
              </p>
              <div className="space-y-3">
                {data.cursos_a_reforzar.map((curso, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg bg-accent-light hover:bg-accent/10 transition-colors"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="font-medium">{curso}</span>
                  </div>
                ))}
              </div>
              <Button className="w-full mt-4 bg-gradient-to-r from-accent to-accent/80">
                Ver Recomendaciones
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
