import type { ReactNode } from 'react';

interface Props {
  titulo: string;
  children: ReactNode;
}

export function Panel({ titulo, children }: Props) {
  return (
    <section className="panel">
      <h2>{titulo}</h2>
      {children}
    </section>
  );
}
