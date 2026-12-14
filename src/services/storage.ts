import { juegosIniciales, generos } from '../data/games';
import type { Juego, Tema } from '../types';
import { validarTitulo, validarCodigo } from '../utils/games';

export const almacen = {
  claveJuegos: 'gameshelf.juegos',
  claveTema: 'gameshelf.tema',

  cargar(): Juego[] {
    try {
      const texto = localStorage.getItem(this.claveJuegos);
      if (texto === null) return juegosIniciales;
      const datos = JSON.parse(texto);
      if (!Array.isArray(datos)) return juegosIniciales;

      // Un JSON puede ser correcto y no contener juegos con todos sus campos.
      const correctos = datos.every(
        (juego) =>
          juego !== null &&
          typeof juego === 'object' &&
          typeof juego.id === 'string' &&
          juego.id.length > 0 &&
          typeof juego.titulo === 'string' &&
          validarTitulo(juego.titulo) &&
          generos.includes(juego.genero) &&
          typeof juego.completado === 'boolean' &&
          Number.isInteger(juego.valoracion) &&
          juego.valoracion >= 0 &&
          juego.valoracion <= 5 &&
          typeof juego.codigo === 'string' &&
          validarCodigo(juego.codigo) &&
          typeof juego.fecha === 'string' &&
          /^\d{4}-\d{2}-\d{2}T/.test(juego.fecha) &&
          !Number.isNaN(Date.parse(juego.fecha)) &&
          typeof juego.notas === 'string',
      );
      if (!correctos) return juegosIniciales;
      for (let indice = 0; indice < datos.length; indice++) {
        const posicionId = datos.findIndex(
          (juego) => juego.id === datos[indice].id,
        );
        const posicionCodigo = datos.findIndex(
          (juego) => juego.codigo === datos[indice].codigo,
        );
        if (posicionId !== indice || posicionCodigo !== indice)
          return juegosIniciales;
      }
      return datos;
    } catch {
      return juegosIniciales;
    }
  },

  guardar(juegos: Juego[]): boolean {
    try {
      localStorage.setItem(this.claveJuegos, JSON.stringify(juegos));
      return true;
    } catch {
      return false;
    }
  },

  cargarTema(): Tema {
    try {
      return localStorage.getItem(this.claveTema) === 'oscuro'
        ? 'oscuro'
        : 'claro';
    } catch {
      return 'claro';
    }
  },

  guardarTema(tema: Tema): boolean {
    try {
      localStorage.setItem(this.claveTema, tema);
      return true;
    } catch {
      return false;
    }
  },
};
