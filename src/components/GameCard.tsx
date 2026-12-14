import type { Juego } from '../types';
import { GAME_COVERS } from '../data/covers';

interface Props {
  juego: Juego;
  seleccionado: boolean;
  seleccionar: (id: string) => void;
  alternar: (id: string) => void;
}

export function TarjetaJuego({
  juego,
  seleccionado,
  seleccionar,
  alternar,
}: Props) {
  return (
    <article className={seleccionado ? 'tarjeta seleccionada' : 'tarjeta'}>
      {GAME_COVERS[juego.codigo] && (
        <img
          src={GAME_COVERS[juego.codigo]}
          alt={'Carátula de ' + juego.titulo}
        />
      )}
      <h3>{juego.titulo}</h3>
      <p>
        {juego.genero} · {juego.valoracion}/5
      </p>
      <p>{juego.completado ? 'Completado' : 'Pendiente'}</p>
      <button
        type="button"
        onClick={() => seleccionar(juego.id)}
        aria-pressed={seleccionado}
      >
        Ver {juego.titulo}
      </button>
      <button type="button" onClick={() => alternar(juego.id)}>
        {juego.completado ? 'Marcar pendiente' : 'Marcar completado'}
      </button>
    </article>
  );
}
