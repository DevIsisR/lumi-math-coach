import { useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { FeedbackResponse } from '@/types';
import { CheckCircle2, XCircle, AlertCircle, Sparkles } from 'lucide-react';

interface FeedbackModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  feedback: FeedbackResponse;
  onNext: () => void;
  isLastQuestion: boolean;
}

const FeedbackModal = ({ open, onOpenChange, feedback, onNext, isLastQuestion }: FeedbackModalProps) => {
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (open && audioRef.current) {
      audioRef.current.play();
    }
  }, [open]);

  const getIcon = () => {
    switch (feedback.is_correct) {
      case 'correcto':
        return <CheckCircle2 className="w-16 h-16 text-success" />;
      case 'incorrecto':
        return <XCircle className="w-16 h-16 text-destructive" />;
      case 'parcial':
        return <AlertCircle className="w-16 h-16 text-accent" />;
    }
  };

  const getTitle = () => {
    switch (feedback.is_correct) {
      case 'correcto':
        return '¡Excelente trabajo! ✨';
      case 'incorrecto':
        return 'Casi lo tienes 💪';
      case 'parcial':
        return '¡Buen intento! 🌟';
    }
  };

  const getBgClass = () => {
    switch (feedback.is_correct) {
      case 'correcto':
        return 'bg-success-light';
      case 'incorrecto':
        return 'bg-destructive/5';
      case 'parcial':
        return 'bg-accent-light';
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <div className="flex flex-col items-center gap-4 mb-4">
            <div className={`p-4 rounded-full ${getBgClass()} animate-float`}>
              {getIcon()}
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-accent animate-pulse-glow" />
              <DialogTitle className="text-2xl text-center">
                {getTitle()}
              </DialogTitle>
              <Sparkles className="w-5 h-5 text-accent animate-pulse-glow" />
            </div>
          </div>
          <DialogDescription className="sr-only">
            Retroalimentación de LUMI sobre tu respuesta
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <div className="bg-muted rounded-lg p-6">
            <div className="flex items-start gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center flex-shrink-0">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-sm text-muted-foreground mb-1">LUMI te dice:</p>
                <p className="text-foreground leading-relaxed whitespace-pre-line">
                  {feedback.feedback_text}
                </p>
              </div>
            </div>

            <audio 
              ref={audioRef} 
              controls 
              className="w-full mt-4"
              src={`data:audio/mp3;base64,${feedback.feedback_audio_base64}`}
            >
              Tu navegador no soporta el elemento de audio.
            </audio>
          </div>

          <Button 
            onClick={onNext}
            className="w-full h-12 text-lg bg-gradient-to-r from-primary to-primary-glow hover:shadow-lg transition-all"
          >
            {isLastQuestion ? 'Ver Resultados Finales' : 'Siguiente Pregunta'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default FeedbackModal;
