import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { clasesApi } from '@/lib/api';
import { ClaseData } from '@/types';
import { ArrowLeft, CheckCircle2, Circle, Play } from 'lucide-react';
import { toast } from 'sonner';

const ClaseDetail = () => {
  const { claseId } = useParams<{ claseId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<ClaseData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadClase();
  }, [claseId]);

  const loadClase = async () => {
    try {
      const userId = localStorage.getItem('userId');
      if (!userId || !claseId) {
        navigate('/dashboard');
        return;
      }

      // Mock data para la clase
      setTimeout(() => {
        const mockData: ClaseData = {
          clase_id: claseId!,
          nombre: 'Ecuaciones Lineales',
          descripcion: 'Aprende a resolver ecuaciones de primer grado con una variable, aplicando las propiedades de la igualdad.',
          actividades: [
            { id: 'act_1', titulo: 'Actividad 1: Despejando X', estado: 'Calificada' },
            { id: 'act_2', titulo: 'Actividad 2: Problemas Aplicados', estado: 'Pendiente' },
            { id: 'act_3', titulo: 'Actividad 3: Reto Final', estado: 'Pendiente' }
          ]
        };
        setData(mockData);
        setIsLoading(false);
      }, 500);
    } catch (error) {
      toast.error('Error al cargar la clase');
      console.error('Clase error:', error);
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <p className="text-muted-foreground">Cargando clase...</p>
      </div>
    );
  }

  if (!data) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto p-6 space-y-6 max-w-4xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate('/dashboard')}
          className="gap-2 hover:bg-primary/5"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Dashboard
        </Button>

        <div className="space-y-2">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {data.nombre}
          </h1>
          <p className="text-lg text-muted-foreground">{data.descripcion}</p>
        </div>

        <div className="space-y-4">
          <h2 className="text-2xl font-semibold flex items-center gap-2">
            Actividades
          </h2>
          
          {data.actividades.map((actividad, index) => (
            <Card 
              key={actividad.id}
              className="hover:shadow-md transition-all cursor-pointer group"
              onClick={() => navigate(`/actividad/${actividad.id}`)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4 flex-1">
                    <div className={`
                      w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0
                      ${actividad.estado === 'Calificada' 
                        ? 'bg-success-light text-success' 
                        : 'bg-primary/10 text-primary'
                      }
                    `}>
                      {actividad.estado === 'Calificada' ? (
                        <CheckCircle2 className="w-6 h-6" />
                      ) : (
                        <Circle className="w-6 h-6" />
                      )}
                    </div>
                    <div className="flex-1">
                      <CardTitle className="group-hover:text-primary transition-colors">
                        {actividad.titulo}
                      </CardTitle>
                      <CardDescription className="mt-1">
                        {actividad.estado === 'Calificada' 
                          ? '¡Actividad completada! Puedes revisar tus resultados.' 
                          : 'Contiene 3 preguntas para resolver'
                        }
                      </CardDescription>
                    </div>
                  </div>
                  <Badge 
                    variant={actividad.estado === 'Calificada' ? "default" : "secondary"}
                    className={actividad.estado === 'Calificada' ? "bg-success text-success-foreground" : ""}
                  >
                    {actividad.estado}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full gap-2 bg-gradient-to-r from-primary to-primary-glow group-hover:shadow-lg transition-all"
                >
                  <Play className="w-4 h-4" />
                  {actividad.estado === 'Calificada' ? 'Ver Resultados' : 'Iniciar Actividad'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClaseDetail;
