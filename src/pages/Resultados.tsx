import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { resultadosApi } from '@/lib/api';
import { ResultadosData } from '@/types';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import { Trophy, Home, Sparkles, TrendingUp } from 'lucide-react';
import { toast } from 'sonner';

const Resultados = () => {
  const { actividadId } = useParams<{ actividadId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<ResultadosData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadResultados();
  }, [actividadId]);

  const loadResultados = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId || !actividadId) {
        navigate('/dashboard');
        return;
      }

      // Mock data para resultados
      setTimeout(() => {
        const mockData: ResultadosData = {
          actividad_id: actividadId!,
          calificacion_final: 17,
          feedback_general: '¡Terminaste la actividad! Has demostrado una gran mejora en el despeje de variables y la interpretación de problemas. Sigue reforzando la comprobación de resultados.',
          datos_radar: {
            labels: ['Interpretación', 'Cálculo', 'Despeje', 'Comprobación'],
            datasets: [
              {
                label: 'Tus Competencias',
                data: [90, 75, 85, 65],
                fill: true,
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: 'rgb(59, 130, 246)'
              }
            ]
          }
        };
        setData(mockData);
        setIsLoading(false);
      }, 600);
    } catch (error) {
      toast.error('Error al cargar los resultados');
      console.error('Resultados error:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <Trophy className="w-12 h-12 text-accent mx-auto mb-4 animate-float" />
          <p className="text-muted-foreground">Calculando tus resultados...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const getCalificacionColor = (nota: number) => {
    if (nota >= 16) return 'bg-success text-success-foreground';
    if (nota >= 11) return 'bg-accent text-accent-foreground';
    return 'bg-destructive text-destructive-foreground';
  };

  const radarData = data.datos_radar.labels.map((label, index) => ({
    competencia: label,
    valor: data.datos_radar.datasets[0].data[index],
  }));

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto p-6 space-y-6 max-w-4xl">
        {/* Header con calificación */}
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-accent to-accent/80 rounded-full flex items-center justify-center animate-float">
              <Trophy className="w-10 h-10 text-accent-foreground" />
            </div>
            <div className="space-y-2">
              <CardTitle className="text-3xl">¡Actividad Completada!</CardTitle>
              <div className="flex items-center justify-center gap-3">
                <span className="text-muted-foreground text-lg">Tu calificación:</span>
                <Badge 
                  className={`text-2xl px-6 py-2 ${getCalificacionColor(data.calificacion_final)}`}
                >
                  {data.calificacion_final}/20
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Feedback General de LUMI */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent" />
              Mensaje de LUMI
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-accent-light rounded-lg p-6 border-l-4 border-accent">
              <p className="text-foreground leading-relaxed">
                {data.feedback_general}
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Gráfico Radar de Competencias */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Análisis de Competencias
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-muted/30 rounded-lg p-4">
              <ResponsiveContainer width="100%" height={400}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="hsl(var(--border))" />
                  <PolarAngleAxis 
                    dataKey="competencia" 
                    tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }}
                  />
                  <PolarRadiusAxis 
                    angle={90} 
                    domain={[0, 100]}
                    tick={{ fill: 'hsl(var(--muted-foreground))' }}
                  />
                  <Radar
                    name="Tus Competencias"
                    dataKey="valor"
                    stroke="hsl(var(--primary))"
                    fill="hsl(var(--primary))"
                    fillOpacity={0.3}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              {data.datos_radar.labels.map((label, index) => (
                <div key={label} className="text-center p-3 bg-primary/5 rounded-lg">
                  <p className="text-sm text-muted-foreground mb-1">{label}</p>
                  <p className="text-2xl font-bold text-primary">
                    {data.datos_radar.datasets[0].data[index]}%
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Botones de navegación */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => navigate('/dashboard')}
            className="flex-1 h-12 gap-2 hover:bg-primary/5"
          >
            <Home className="w-4 h-4" />
            Volver al Dashboard
          </Button>
          <Button
            onClick={() => navigate('/dashboard')}
            className="flex-1 h-12 bg-gradient-to-r from-primary to-primary-glow"
          >
            Continuar Aprendiendo
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Resultados;
