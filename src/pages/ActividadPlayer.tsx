import { useEffect, useState, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { actividadesApi, respuestasApi } from '@/lib/api';
import { ActividadData, FeedbackResponse } from '@/types';
import { Camera, Mic, Upload, ArrowLeft, Loader2, Sparkles } from 'lucide-react';
import { toast } from 'sonner';
import FeedbackModal from '@/components/FeedbackModal';

const ActividadPlayer = () => {
  const { actividadId } = useParams<{ actividadId: string }>();
  const navigate = useNavigate();
  const [data, setData] = useState<ActividadData | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [feedback, setFeedback] = useState<FeedbackResponse | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadActividad();
  }, [actividadId]);

  const loadActividad = async () => {
    try {
      if (!actividadId) {
        navigate('/dashboard');
        return;
      }

      // Mock data para la actividad
      setTimeout(() => {
        const mockData: ActividadData = {
          actividad_id: actividadId!,
          titulo: 'Actividad 2: Problemas Aplicados',
          preguntas: [
            { id: 'p1', enunciado: 'Si 2x + 5 = 15, ¿cuál es el valor de x?' },
            { id: 'p2', enunciado: 'María tiene el doble de la edad de Juan. Si la suma de sus edades es 30, ¿qué edad tiene Juan?' },
            { id: 'p3', enunciado: 'Resuelve para y: 3y - 2 = 10' }
          ]
        };
        setData(mockData);
        setIsLoading(false);
      }, 400);
    } catch (error) {
      toast.error('Error al cargar la actividad');
      console.error('Actividad error:', error);
      setIsLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      toast.success(`Archivo seleccionado: ${file.name}`);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      toast.error('Por favor sube una foto de tu respuesta');
      return;
    }

    setIsSubmitting(true);

    // Mock respuesta de IA
    setTimeout(() => {
      const mockFeedback: FeedbackResponse = {
        feedback_text: '¡Gran trabajo al plantear la ecuación! Noté que tu procedimiento está muy bien estructurado. El despeje de la variable lo hiciste correctamente. ¡Sigue así, la práctica constante es la clave para dominar estos conceptos!',
        feedback_audio_base64: '', // En producción vendría el audio real
        is_correct: Math.random() > 0.3 ? 'correcto' : 'parcial'
      };
      
      setFeedback(mockFeedback);
      setShowFeedback(true);
      setIsSubmitting(false);
    }, 2000);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    setFeedback(null);
    setSelectedFile(null);
    
    if (data && currentQuestion < data.preguntas.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Última pregunta completada, ir a resultados
      navigate(`/resultados/${actividadId}`);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5 flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-12 h-12 text-primary mx-auto mb-4 animate-pulse-glow" />
          <p className="text-muted-foreground">Preparando tu actividad...</p>
        </div>
      </div>
    );
  }

  if (!data) return null;

  const progress = ((currentQuestion + 1) / data.preguntas.length) * 100;
  const preguntaActual = data.preguntas[currentQuestion];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="container mx-auto p-6 space-y-6 max-w-3xl">
        <Button 
          variant="ghost" 
          onClick={() => navigate(-1)}
          className="gap-2 hover:bg-primary/5"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver
        </Button>

        <div className="space-y-4">
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span className="font-medium">{data.titulo}</span>
              <span className="text-primary font-bold">
                Pregunta {currentQuestion + 1} de {data.preguntas.length}
              </span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          <Card className="border-2 border-primary/20">
            <CardHeader>
              <CardTitle className="text-2xl">
                {preguntaActual.enunciado}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="bg-accent-light rounded-lg p-4 border-2 border-dashed border-accent/30">
                <p className="text-sm text-muted-foreground text-center mb-4">
                  Sube una foto de tu solución o graba tu explicación
                </p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <Button
                    variant="outline"
                    className="h-auto py-6 flex-col gap-3 hover:bg-primary/5 hover:border-primary transition-all"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isSubmitting}
                  >
                    <Camera className="w-8 h-8 text-primary" />
                    <span className="font-semibold">Subir Foto</span>
                  </Button>
                  
                  <Button
                    variant="outline"
                    className="h-auto py-6 flex-col gap-3 hover:bg-accent/10 hover:border-accent transition-all"
                    disabled={isSubmitting}
                    onClick={() => toast.info('Función de audio en desarrollo')}
                  >
                    <Mic className="w-8 h-8 text-accent" />
                    <span className="font-semibold">Grabar Audio</span>
                  </Button>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                />

                {selectedFile && (
                  <div className="mt-4 p-3 bg-success-light rounded-lg flex items-center gap-2">
                    <Upload className="w-5 h-5 text-success" />
                    <span className="text-sm font-medium">{selectedFile.name}</span>
                  </div>
                )}
              </div>

              <Button
                className="w-full h-14 text-lg bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all"
                onClick={handleSubmit}
                disabled={!selectedFile || isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    LUMI está pensando...
                  </>
                ) : (
                  'Enviar Respuesta'
                )}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {feedback && (
        <FeedbackModal
          open={showFeedback}
          onOpenChange={setShowFeedback}
          feedback={feedback}
          onNext={handleNextQuestion}
          isLastQuestion={currentQuestion === data.preguntas.length - 1}
        />
      )}
    </div>
  );
};

export default ActividadPlayer;
