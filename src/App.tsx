import { useEffect, useState } from 'react';
import type { DatosJuego, Tema } from './types';
import { almacen } from './services/storage';
import { buscarJuegos, ordenarJuegos } from './utils/games';
import { Cabecera } from './components/Header';
import { Panel } from './components/Panel';
import { ListaJuegos } from './components/GameList';
import { DetalleJuego } from './components/GameDetail';
import { FormularioJuego } from './components/GameForm';
import { Buscador } from './components/SearchToolbar';
import { Coleccion } from './domain/GameCollection';
import { SelectorTema } from './components/ThemeToggle';

export default function App() {
  const [juegos, setJuegos] = useState(() => almacen.cargar());
  const [tema, setTema] = useState<Tema>(() => almacen.cargarTema());
  const [seleccionado, setSeleccionado] = useState<string | null>(null);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [idEdicion, setIdEdicion] = useState<string | null>(null);
  const [texto, setTexto] = useState('');
  const [filtro, setFiltro] = useState('todos');
  const [orden, setOrden] = useState('titulo');
  const [ascendente, setAscendente] = useState(true);
  const [errorGuardado, setErrorGuardado] = useState(false);
  const [errorTema, setErrorTema] = useState(false);

  useEffect(() => {
    setErrorGuardado(!almacen.guardar(juegos));
    document.title = 'Mis videojuegos (' + juegos.length + ')';
  }, [juegos]);

  useEffect(() => {
    setErrorTema(!almacen.guardarTema(tema));
    document.documentElement.dataset.theme = tema;
  }, [tema]);

  const juegoSeleccionado = juegos.find((juego) => juego.id === seleccionado);
  const juegoEditado = juegos.find((juego) => juego.id === idEdicion);
  const encontrados = buscarJuegos(juegos, texto);
  const filtrados = encontrados.filter((juego) => {
    if (filtro === 'pendientes') return !juego.completado;
    if (filtro === 'completados') return juego.completado;
    return true;
  });
  const visibles = ordenarJuegos(filtrados, orden, ascendente);
  const coleccion = new Coleccion(juegos);

  function guardarJuego(datos: DatosJuego) {
    if (idEdicion !== null) {
      setJuegos(
        juegos.map((juego) =>
          juego.id === idEdicion ? { ...juego, ...datos } : juego,
        ),
      );
    } else {
      let numero = 1;
      while (juegos.some((juego) => juego.id === 'g' + numero)) {
        numero++;
      }
      const nuevoJuego = {
        ...datos,
        id: 'g' + numero,
        fecha: new Date().toISOString(),
      };
      setJuegos([...juegos, nuevoJuego]);
      setSeleccionado(nuevoJuego.id);
      setTexto('');
      setFiltro('todos');
    }
    setFormularioAbierto(false);
    setIdEdicion(null);
  }

  function editarJuego(id: string) {
    setIdEdicion(id);
    setFormularioAbierto(true);
  }

  function borrarJuego(id: string) {
    const juego = juegos.find((elemento) => elemento.id === id);
    if (!juego || !window.confirm('¿Borrar ' + juego.titulo + '?')) return;
    setJuegos(juegos.filter((elemento) => elemento.id !== id));
    if (seleccionado === id) setSeleccionado(null);
    if (idEdicion === id) {
      setIdEdicion(null);
      setFormularioAbierto(false);
    }
  }

  function vaciarColeccion() {
    if (
      !window.confirm(
        '¿Borrar todos los juegos de la colección (' + juegos.length + ')?',
      )
    )
      return;
    setJuegos([]);
    setSeleccionado(null);
    setIdEdicion(null);
    setFormularioAbierto(false);
  }

  function alternarCompletado(id: string) {
    setJuegos(
      juegos.map((juego) =>
        juego.id === id ? { ...juego, completado: !juego.completado } : juego,
      ),
    );
  }

  function valorarJuego(id: string, valoracion: number) {
    setJuegos(
      juegos.map((juego) =>
        juego.id === id ? { ...juego, valoracion } : juego,
      ),
    );
  }

  return (
    <div className="aplicacion">
      <Cabecera />
      <main>
        <div className="acciones">
          <button
            type="button"
            onClick={() => {
              setIdEdicion(null);
              setFormularioAbierto(true);
            }}
          >
            Añadir juego
          </button>
          <SelectorTema tema={tema} cambiar={setTema} />
          <button
            type="button"
            className="peligro"
            disabled={juegos.length === 0}
            onClick={vaciarColeccion}
          >
            Vaciar colección
          </button>
        </div>
        {errorGuardado && (
          <p className="error" role="alert">
            No se han podido guardar los juegos en este navegador.
          </p>
        )}
        {errorTema && (
          <p className="error" role="alert">
            No se ha podido guardar el tema en este navegador.
          </p>
        )}
        {formularioAbierto && (
          <FormularioJuego
            key={idEdicion || 'nuevo'}
            juego={juegoEditado}
            codigos={juegos
              .filter((juego) => juego.id !== idEdicion)
              .map((juego) => juego.codigo)}
            guardar={guardarJuego}
            cancelar={() => {
              setFormularioAbierto(false);
              setIdEdicion(null);
            }}
          />
        )}
        <Panel titulo="Colección">
          <Buscador
            texto={texto}
            filtro={filtro}
            orden={orden}
            ascendente={ascendente}
            cambiarTexto={setTexto}
            cambiarFiltro={setFiltro}
            cambiarOrden={setOrden}
            cambiarDireccion={setAscendente}
          />
          <ListaJuegos
            juegos={visibles}
            seleccionado={seleccionado}
            seleccionar={setSeleccionado}
            alternar={alternarCompletado}
          />
        </Panel>
        <DetalleJuego
          juego={juegoSeleccionado}
          editar={editarJuego}
          borrar={borrarJuego}
          valorar={valorarJuego}
        />
        <Panel titulo="Resumen">
          <p>Total: {juegos.length}</p>
          <p>Completados: {coleccion.contarCompletados()}</p>
          <p>Valoración media: {coleccion.calcularMedia().toFixed(1)}</p>
          <ul>
            {coleccion.contarPorGenero().map((dato) => (
              <li key={dato.genero}>
                {dato.genero}: {dato.cantidad}
              </li>
            ))}
          </ul>
        </Panel>
      </main>
      <footer>Práctica 3.1 · Colección de videojuegos</footer>
    </div>
  );
}
