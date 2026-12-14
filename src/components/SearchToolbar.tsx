import type { ChangeEvent } from 'react';

interface Props {
  texto: string;
  filtro: string;
  orden: string;
  ascendente: boolean;
  cambiarTexto: (texto: string) => void;
  cambiarFiltro: (filtro: string) => void;
  cambiarOrden: (orden: string) => void;
  cambiarDireccion: (ascendente: boolean) => void;
}

export function Buscador({
  texto,
  filtro,
  orden,
  ascendente,
  cambiarTexto,
  cambiarFiltro,
  cambiarOrden,
  cambiarDireccion,
}: Props) {
  function buscar(evento: ChangeEvent<HTMLInputElement>) {
    cambiarTexto(evento.target.value);
  }

  return (
    <div className="buscador">
      <label>
        Buscar por título
        <input
          value={texto}
          onChange={buscar}
          onKeyDown={(evento) => {
            if (evento.key === 'Escape') cambiarTexto('');
          }}
        />
      </label>
      <label>
        Estado
        <select
          value={filtro}
          onChange={(evento) => cambiarFiltro(evento.target.value)}
        >
          <option value="todos">Todos</option>
          <option value="pendientes">Pendientes</option>
          <option value="completados">Completados</option>
        </select>
      </label>
      <label>
        Ordenar por
        <select
          value={orden}
          onChange={(evento) => cambiarOrden(evento.target.value)}
        >
          <option value="titulo">Título</option>
          <option value="valoracion">Valoración</option>
        </select>
      </label>
      <label>
        Dirección
        <select
          value={ascendente ? 'asc' : 'desc'}
          onChange={(evento) => cambiarDireccion(evento.target.value === 'asc')}
        >
          <option value="asc">Ascendente</option>
          <option value="desc">Descendente</option>
        </select>
      </label>
    </div>
  );
}
