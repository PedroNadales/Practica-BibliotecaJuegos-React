import { useState } from 'react';

interface Props {
  valor: number;
  cambiar: (valor: number) => void;
  etiqueta: string;
  grande?: boolean;
}

export function Estrellas({ valor, cambiar, etiqueta, grande = false }: Props) {
  const [vistaPrevia, setVistaPrevia] = useState(0);
  const mostradas = vistaPrevia || valor;

  return (
    <div
      className={grande ? 'estrellas grandes' : 'estrellas'}
      role="group"
      aria-label={etiqueta}
      onMouseLeave={() => setVistaPrevia(0)}
    >
      {[1, 2, 3, 4, 5].map((numero) => (
        <button
          key={numero}
          type="button"
          className={numero <= mostradas ? 'marcada' : ''}
          aria-label={etiqueta + ': ' + numero}
          aria-pressed={numero === valor}
          onMouseEnter={() => setVistaPrevia(numero)}
          onFocus={() => setVistaPrevia(numero)}
          onBlur={() => setVistaPrevia(0)}
          onClick={() => cambiar(numero)}
        >
          ★
        </button>
      ))}
    </div>
  );
}
