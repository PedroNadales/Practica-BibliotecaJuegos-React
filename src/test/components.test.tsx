import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, it, vi } from 'vitest';
import App from '../App';
import { TarjetaJuego } from '../components/GameCard';
import { ListaJuegos } from '../components/GameList';
import { FormularioJuego } from '../components/GameForm';
import { Estrellas } from '../components/StarRating';
import { juegosIniciales } from '../data/games';
import { almacen } from '../services/storage';

it('muestra las props de una tarjeta y envía el id al seleccionar', async () => {
  const seleccionar = vi.fn();
  render(
    <TarjetaJuego
      juego={juegosIniciales[0]}
      seleccionado={false}
      seleccionar={seleccionar}
      alternar={vi.fn()}
    />,
  );
  expect(screen.getByRole('heading', { name: 'Hollow Knight' })).toBeVisible();
  await userEvent.click(
    screen.getByRole('button', { name: 'Ver Hollow Knight' }),
  );
  expect(seleccionar).toHaveBeenCalledWith('g1');
});

it('muestra un mensaje cuando la lista está vacía', () => {
  render(
    <ListaJuegos
      juegos={[]}
      seleccionado={null}
      seleccionar={vi.fn()}
      alternar={vi.fn()}
    />,
  );
  expect(screen.getByText('No hay juegos para mostrar.')).toBeVisible();
});

it('valida título y código al perder el foco e impide guardar datos incorrectos', async () => {
  const guardar = vi.fn();
  render(
    <FormularioJuego
      juego={undefined}
      codigos={[]}
      guardar={guardar}
      cancelar={vi.fn()}
    />,
  );
  fireEvent.change(screen.getByLabelText('Título'), {
    target: { value: '@@' },
  });
  fireEvent.blur(screen.getByLabelText('Título'));
  expect(screen.getByText(/Escribe un título/)).toBeVisible();
  fireEvent.change(screen.getByLabelText('Código'), {
    target: { value: '123' },
  });
  fireEvent.blur(screen.getByLabelText('Código'));
  expect(screen.getByText(/El código debe tener/)).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Guardar juego' }));
  expect(guardar).not.toHaveBeenCalled();
});

it('añade un juego válido desde App y lo guarda en el navegador', async () => {
  render(<App />);
  await userEvent.click(screen.getByRole('button', { name: 'Añadir juego' }));
  await userEvent.type(screen.getByLabelText('Título'), 'Portal 2');
  await userEvent.type(screen.getByLabelText('Código'), 'GS-0009');
  await userEvent.click(screen.getByRole('button', { name: 'Guardar juego' }));
  expect(screen.getByRole('button', { name: 'Ver Portal 2' })).toBeVisible();
  expect(
    almacen.cargar().find((juego) => juego.titulo === 'Portal 2'),
  ).toBeDefined();
  expect(document.title).toBe('Mis videojuegos (9)');
});

it('muestra el detalle seleccionado y permite editarlo y cancelar otra edición', async () => {
  render(<App />);
  expect(screen.getByText('Nada seleccionado.')).toBeVisible();
  await userEvent.click(
    screen.getByRole('button', { name: 'Ver Hollow Knight' }),
  );
  expect(screen.getByText('Código: GS-0001')).toBeVisible();
  expect(screen.getByText('Fecha de alta: 1/11/2026')).toBeVisible();
  expect(
    screen.getByText('Notas: Explorar las zonas pendientes.'),
  ).toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: 'Editar juego' }));
  await userEvent.clear(screen.getByLabelText('Título'));
  await userEvent.type(
    screen.getByLabelText('Título'),
    'Hollow Knight editado',
  );
  await userEvent.click(
    screen.getByRole('button', { name: 'Guardar cambios' }),
  );
  expect(
    screen.getByRole('button', { name: 'Ver Hollow Knight editado' }),
  ).toBeVisible();
  expect(
    screen.getAllByRole('heading', { name: 'Hollow Knight editado' }),
  ).toHaveLength(2);
  await userEvent.click(screen.getByRole('button', { name: 'Editar juego' }));
  await userEvent.clear(screen.getByLabelText('Título'));
  await userEvent.click(screen.getByRole('button', { name: 'Cancelar' }));
  expect(
    screen.getByRole('button', { name: 'Ver Hollow Knight editado' }),
  ).toBeVisible();
});

it('combina búsqueda, filtro y ordenación en la lista', async () => {
  render(<App />);
  await userEvent.type(screen.getByLabelText('Buscar por título'), 'a');
  await userEvent.selectOptions(screen.getByLabelText('Estado'), 'completados');
  await userEvent.selectOptions(
    screen.getByLabelText('Ordenar por'),
    'valoracion',
  );
  await userEvent.selectOptions(screen.getByLabelText('Dirección'), 'desc');
  const tarjetas = screen.getAllByRole('article');
  expect(tarjetas).toHaveLength(1);
  expect(within(tarjetas[0]).getByRole('heading')).toHaveTextContent('Hades');
});

it('previsualiza estrellas sin guardar hasta el clic y envía el valor correcto', async () => {
  const cambiar = vi.fn();
  render(<Estrellas valor={2} cambiar={cambiar} etiqueta="Puntuación" />);
  const cuarta = screen.getByRole('button', { name: 'Puntuación: 4' });
  fireEvent.mouseEnter(cuarta);
  expect(cuarta).toHaveClass('marcada');
  expect(cambiar).not.toHaveBeenCalled();
  fireEvent.mouseLeave(screen.getByRole('group'));
  expect(cuarta).not.toHaveClass('marcada');
  await userEvent.click(cuarta);
  expect(cambiar).toHaveBeenCalledWith(4);
});

it('cambia la valoración del detalle y actualiza la tarjeta', async () => {
  render(<App />);
  await userEvent.click(
    screen.getByRole('button', { name: 'Ver Hollow Knight' }),
  );
  await userEvent.click(
    screen.getByRole('button', { name: 'Valoración del detalle: 2' }),
  );
  const tarjeta = screen
    .getByRole('button', { name: 'Ver Hollow Knight' })
    .closest('article')!;
  expect(within(tarjeta).getByText('Plataformas · 2/5')).toBeVisible();
  expect(almacen.cargar()[0].valoracion).toBe(2);
});

it('persiste el tema y lo recupera al abrir la aplicación', async () => {
  const vista = render(<App />);
  await userEvent.click(
    screen.getByRole('button', { name: 'Activar modo oscuro' }),
  );
  expect(localStorage.getItem(almacen.claveTema)).toBe('oscuro');
  vista.unmount();
  render(<App />);
  expect(document.documentElement).toHaveAttribute('data-theme', 'oscuro');
  expect(
    screen.getByRole('button', { name: 'Activar modo claro' }),
  ).toBeVisible();
});

it('pide confirmación al borrar y al vaciar, y limpia la selección', async () => {
  const confirmar = vi.spyOn(window, 'confirm').mockReturnValue(false);
  render(<App />);
  await userEvent.click(
    screen.getByRole('button', { name: 'Ver Hollow Knight' }),
  );
  await userEvent.click(
    screen.getByRole('button', { name: 'Borrar Hollow Knight' }),
  );
  expect(confirmar).toHaveBeenCalledWith('¿Borrar Hollow Knight?');
  expect(
    screen.getByRole('button', { name: 'Ver Hollow Knight' }),
  ).toBeVisible();
  confirmar.mockReturnValue(true);
  await userEvent.click(
    screen.getByRole('button', { name: 'Borrar Hollow Knight' }),
  );
  expect(screen.getByText('Nada seleccionado.')).toBeVisible();
  await userEvent.click(
    screen.getByRole('button', { name: 'Vaciar colección' }),
  );
  expect(confirmar).toHaveBeenLastCalledWith(
    '¿Borrar todos los juegos de la colección (7)?',
  );
  expect(screen.getByText('No hay juegos para mostrar.')).toBeVisible();
  expect(almacen.cargar()).toEqual([]);
});
