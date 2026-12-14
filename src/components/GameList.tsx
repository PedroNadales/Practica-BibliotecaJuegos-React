import type { Juego } from '../types';
import { TarjetaJuego } from './GameCard';

interface Props {
  juegos: Juego[];
  seleccionado: string | null;
  seleccionar: (id: string) => void;
  alternar: (id: string) => void;
}

export function ListaJuegos({
  juegos,
  seleccionado,
  seleccionar,
  alternar,
}: Props) {
  if (juegos.length === 0) return <p>No hay juegos para mostrar.</p>;
  return (
    <div className="lista">
      {juegos.map((juego) => (
        <TarjetaJuego
          key={juego.id}
          juego={juego}
          seleccionado={juego.id === seleccionado}
          seleccionar={seleccionar}
          alternar={alternar}
        />
      ))}
    </div>
  );
}
