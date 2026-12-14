export type Genero =
  'Aventura' | 'RPG' | 'Acción' | 'Estrategia' | 'Simulación' | 'Plataformas';

export interface Juego {
  id: string;
  titulo: string;
  genero: Genero;
  completado: boolean;
  valoracion: number;
  codigo: string;
  fecha: string;
  notas: string;
}

export interface DatosJuego {
  titulo: string;
  genero: Genero;
  completado: boolean;
  valoracion: number;
  codigo: string;
  notas: string;
}

export interface Errores {
  titulo: string;
  codigo: string;
}

export type Tema = 'claro' | 'oscuro';
