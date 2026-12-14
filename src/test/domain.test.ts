import { describe, expect, it } from 'vitest';
import { juegosIniciales } from '../data/games';
import { Coleccion } from '../domain/GameCollection';
import { almacen } from '../services/storage';
import { buscarJuegos, ordenarJuegos } from '../utils/games';

describe('Colección y almacenamiento', () => {
  it('busca por título sin distinguir mayúsculas', () => {
    expect(
      buscarJuegos(juegosIniciales, ' HOLLOW ').map((juego) => juego.titulo),
    ).toEqual(['Hollow Knight']);
    expect(buscarJuegos(juegosIniciales, 'inexistente')).toEqual([]);
  });

  it('ordena por título y valoración sin cambiar el array original', () => {
    const copia = juegosIniciales.map((juego) => ({ ...juego }));
    expect(ordenarJuegos(juegosIniciales, 'titulo', true)[0].titulo).toBe(
      'Celeste',
    );
    expect(
      ordenarJuegos(juegosIniciales, 'valoracion', true)[0].valoracion,
    ).toBe(0);
    expect(
      ordenarJuegos(juegosIniciales, 'valoracion', false)[0].valoracion,
    ).toBe(5);
    expect(juegosIniciales).toEqual(copia);
  });

  it('calcula estadísticas, incluidos los casos sin juegos', () => {
    const coleccion = new Coleccion(juegosIniciales);
    expect(coleccion.contarCompletados()).toBe(3);
    expect(coleccion.calcularMedia()).toBe(3.875);
    expect(coleccion.contarPorGenero()).toContainEqual({
      genero: 'RPG',
      cantidad: 2,
    });
    expect(new Coleccion([]).calcularMedia()).toBe(0);
  });

  it('guarda y recupera juegos y conserva una colección vacía', () => {
    expect(almacen.guardar([juegosIniciales[0]])).toBe(true);
    expect(almacen.cargar()).toEqual([juegosIniciales[0]]);
    almacen.guardar([]);
    expect(almacen.cargar()).toEqual([]);
  });

  it('recupera los ejemplos si el JSON está mal escrito', () => {
    localStorage.setItem(almacen.claveJuegos, '{mal');
    expect(almacen.cargar()).toEqual(juegosIniciales);
  });

  it('recupera los ejemplos si no hay un array', () => {
    localStorage.setItem(almacen.claveJuegos, '{}');
    expect(almacen.cargar()).toEqual(juegosIniciales);
  });

  it('recupera los ejemplos si faltan propiedades', () => {
    localStorage.setItem(almacen.claveJuegos, '[{}]');
    expect(almacen.cargar()).toEqual(juegosIniciales);
  });

  it('recupera los ejemplos si un elemento es null', () => {
    localStorage.setItem(almacen.claveJuegos, '[null]');
    expect(almacen.cargar()).toEqual(juegosIniciales);
  });

  it('rechaza juegos con identificadores o códigos repetidos', () => {
    almacen.guardar([
      juegosIniciales[0],
      { ...juegosIniciales[1], id: juegosIniciales[0].id },
    ]);
    expect(almacen.cargar()).toEqual(juegosIniciales);
    almacen.guardar([
      juegosIniciales[0],
      { ...juegosIniciales[1], codigo: juegosIniciales[0].codigo },
    ]);
    expect(almacen.cargar()).toEqual(juegosIniciales);
  });
});
