import type { Juego } from '../types';
import { formatearFecha } from '../utils/games';
import { Panel } from './Panel';
import { Estrellas } from './StarRating';

interface Props {
  juego: Juego | undefined;
  editar: (id: string) => void;
  borrar: (id: string) => void;
  valorar: (id: string, valor: number) => void;
}

export function DetalleJuego({ juego, editar, borrar, valorar }: Props) {
  return (
    <Panel titulo="Detalle del juego">
      {!juego ? (
        <p>Nada seleccionado.</p>
      ) : (
        <>
          <h3>{juego.titulo}</h3>
          <p>Código: {juego.codigo}</p>
          <p>Fecha de alta: {formatearFecha(juego.fecha)}</p>
          <p>Notas: {juego.notas || 'Sin notas.'}</p>
          <Estrellas
            valor={juego.valoracion}
            cambiar={(valor) => valorar(juego.id, valor)}
            etiqueta="Valoración del detalle"
            grande
          />
          <button type="button" onClick={() => editar(juego.id)}>
            Editar juego
          </button>
          <button
            type="button"
            className="peligro"
            onClick={() => borrar(juego.id)}
          >
            Borrar {juego.titulo}
          </button>
        </>
      )}
    </Panel>
  );
}
