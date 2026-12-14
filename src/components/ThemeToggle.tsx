import type { Tema } from '../types';

interface Props {
  tema: Tema;
  cambiar: (tema: Tema) => void;
}

export function SelectorTema({ tema, cambiar }: Props) {
  return (
    <button
      type="button"
      onClick={() => cambiar(tema === 'claro' ? 'oscuro' : 'claro')}
    >
      {tema === 'claro' ? 'Activar modo oscuro' : 'Activar modo claro'}
    </button>
  );
}
