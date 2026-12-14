import { useState } from 'react';
import type { FormEvent } from 'react';
import type { DatosJuego, Errores, Genero, Juego } from '../types';
import { generos } from '../data/games';
import { validarCodigo, validarTitulo } from '../utils/games';
import { Estrellas } from './StarRating';
import { Panel } from './Panel';

interface Props {
  juego: Juego | undefined;
  codigos: string[];
  guardar: (datos: DatosJuego) => void;
  cancelar: () => void;
}

export function FormularioJuego({ juego, codigos, guardar, cancelar }: Props) {
  const [titulo, setTitulo] = useState(juego?.titulo || '');
  const [codigo, setCodigo] = useState(juego?.codigo || '');
  const [genero, setGenero] = useState<Genero>(juego?.genero || 'Aventura');
  const [valoracion, setValoracion] = useState(juego?.valoracion || 0);
  const [completado, setCompletado] = useState(juego?.completado || false);
  const [notas, setNotas] = useState(juego?.notas || '');
  const [errores, setErrores] = useState<Errores>({ titulo: '', codigo: '' });

  function comprobarTitulo(): string {
    return validarTitulo(titulo)
      ? ''
      : 'Escribe un título de 2 a 60 caracteres, sin símbolos como @.';
  }

  function comprobarCodigo(): string {
    if (!validarCodigo(codigo))
      return 'El código debe tener el formato GS-0000.';
    if (codigos.includes(codigo)) return 'Ese código ya existe.';
    return '';
  }

  function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const nuevosErrores = {
      titulo: comprobarTitulo(),
      codigo: comprobarCodigo(),
    };
    setErrores(nuevosErrores);
    if (nuevosErrores.titulo || nuevosErrores.codigo) return;
    guardar({
      titulo: titulo.trim(),
      codigo,
      genero,
      valoracion,
      completado,
      notas: notas.trim(),
    });
  }

  return (
    <Panel titulo={juego ? 'Editar juego' : 'Añadir juego'}>
      <form onSubmit={enviar} noValidate>
        <label>
          Título
          <input
            value={titulo}
            maxLength={60}
            onChange={(evento) => setTitulo(evento.target.value)}
            onBlur={() => setErrores({ ...errores, titulo: comprobarTitulo() })}
          />
        </label>
        {errores.titulo && (
          <p className="error" role="alert">
            {errores.titulo}
          </p>
        )}
        <label>
          Código
          <input
            value={codigo}
            placeholder="GS-0009"
            onChange={(evento) => setCodigo(evento.target.value)}
            onBlur={() => setErrores({ ...errores, codigo: comprobarCodigo() })}
          />
        </label>
        {errores.codigo && (
          <p className="error" role="alert">
            {errores.codigo}
          </p>
        )}
        <label>
          Género
          <select
            value={genero}
            onChange={(evento) => setGenero(evento.target.value as Genero)}
          >
            {generos.map((opcion) => (
              <option key={opcion}>{opcion}</option>
            ))}
          </select>
        </label>
        <p>Valoración: {valoracion}/5</p>
        <Estrellas
          valor={valoracion}
          cambiar={setValoracion}
          etiqueta="Valoración del formulario"
        />
        <label className="casilla">
          <input
            type="checkbox"
            checked={completado}
            onChange={(evento) => setCompletado(evento.target.checked)}
          />
          Completado
        </label>
        <label>
          Notas
          <textarea
            value={notas}
            maxLength={500}
            onChange={(evento) => setNotas(evento.target.value)}
          />
        </label>
        <button type="submit">
          {juego ? 'Guardar cambios' : 'Guardar juego'}
        </button>
        <button type="button" onClick={cancelar}>
          Cancelar
        </button>
      </form>
    </Panel>
  );
}
