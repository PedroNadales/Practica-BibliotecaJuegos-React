import type { Juego } from '../types';
import { generos } from '../data/games';

export class Coleccion {
  juegos: Juego[];

  constructor(juegos: Juego[]) {
    this.juegos = juegos;
  }

  contarCompletados(): number {
    return this.juegos.filter((juego) => juego.completado).length;
  }

  calcularMedia(): number {
    if (this.juegos.length === 0) return 0;
    const suma = this.juegos.reduce(
      (total, juego) => total + juego.valoracion,
      0,
    );
    return suma / this.juegos.length;
  }

  contarPorGenero() {
    return generos.map((genero) => ({
      genero,
      cantidad: this.juegos.filter((juego) => juego.genero === genero).length,
    }));
  }
}
