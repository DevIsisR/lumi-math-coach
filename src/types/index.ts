export interface User {
  user_id: string;
  nombre: string;
  token?: string;
}

export interface Competencia {
  id: string;
  nombre: string;
}

export interface NotaReciente {
  id: string;
  nombre_clase: string;
  nota: number;
}

export interface DashboardData {
  user_id: string;
  nombre: string;
  competencias: Competencia[];
  progreso_general: number;
  notas_recientes: NotaReciente[];
  cursos_a_reforzar: string[];
}

export interface Actividad {
  id: string;
  titulo: string;
  estado: 'Pendiente' | 'Calificada';
}

export interface ClaseData {
  clase_id: string;
  nombre: string;
  descripcion: string;
  actividades: Actividad[];
}

export interface Pregunta {
  id: string;
  enunciado: string;
}

export interface ActividadData {
  actividad_id: string;
  titulo: string;
  preguntas: Pregunta[];
}

export interface FeedbackResponse {
  feedback_text: string;
  feedback_audio_base64: string;
  is_correct: 'correcto' | 'incorrecto' | 'parcial';
}

export interface RadarDataset {
  label: string;
  data: number[];
  fill: boolean;
  backgroundColor: string;
  borderColor: string;
}

export interface ResultadosData {
  actividad_id: string;
  calificacion_final: number;
  feedback_general: string;
  datos_radar: {
    labels: string[];
    datasets: RadarDataset[];
  };
}
