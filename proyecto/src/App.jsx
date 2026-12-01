import { useState } from 'react';
import TarjetaNavidad from './components/TarjetaNavidad';
import ContadorRegalos from './components/ContadorRegalos';

const IMAGENES_GRILLA = [
  {
    id: 1,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQDTtUbTjJZ_y83nE0e-fwoZkaRdOcYgmnXvEDx1305w&s=10',
    alt: 'Árbol de Navidad iluminado',
  },
  {
    id: 2,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRazTfeXGZQnumq7RnCkzlfPM2Bjx04BXAPnrp_RZUoEA&s',
    alt: 'Esferas y luces festivas',
  },
  {
    id: 3,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMih3Amknm5A5E6r1u-ipY86iWkVC2kgCEzePVAzFiFw&s=10',
    alt: 'Regalos bajo el árbol',
  },
  {
    id: 4,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRcZbqU7JrzpLELzJQeVBv38SsjWyN97pvc_ZFmVXYHuQ&s=10',
    alt: 'Decoración de invierno',
  },
  {
    id: 5,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQi2QxF6ZnPyphhajvFbM4IuUOSXYQ8AgtweQwUxyGFzw&s',
    alt: 'Velas y ambiente navideño',
  },
  {
    id: 6,
    src: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRD-dg0a4a4aLVJLKOQP3PboCE5XmOTTRi5t6vegr-ZHw&s',
    alt: 'Corona y luces de diciembre',
  },
];

function App() {
  const [paginaActiva, setPaginaActiva] = useState(1);
  const [deseo, setDeseo] = useState('');
  const [deseosGuardados, setDeseosGuardados] = useState([
    'Salud y unión para toda la familia',
    'Aprobar Programación Web II con buena nota',
  ]);

  function agregarDeseo(e) {
    e.preventDefault();
    const limpio = deseo.trim();
    if (!limpio) return;
    setDeseosGuardados((prev) => [...prev, limpio]);
    setDeseo('');
  }

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">
      <header className="bg-danger text-white py-4 px-3 shadow-sm">
        <div className="container text-center">
          <h1 className="fw-bold mb-1">Pagina sobre la Navidad</h1>
          <p className="mb-0">Conociendo mas sobre la Navidad</p>
        </div>
      </header>
      <nav className="bg-dark text-white py-2 px-3 shadow-sm">
        <div className="container d-flex flex-wrap justify-content-center gap-2">
          <button
            type="button"
            className={`btn btn-sm ${paginaActiva === 1 ? 'btn-success fw-bold' : 'btn-outline-light'}`}
            onClick={() => setPaginaActiva(1)}
          >
            1. Inicio
          </button>
          <button
            type="button"
            className={`btn btn-sm ${paginaActiva === 2 ? 'btn-success fw-bold' : 'btn-outline-light'}`}
            onClick={() => setPaginaActiva(2)}
          >
            2. Carrusel
          </button>
          <button
            type="button"
            className={`btn btn-sm ${paginaActiva === 3 ? 'btn-success fw-bold' : 'btn-outline-light'}`}
            onClick={() => setPaginaActiva(3)}
          >
            3. Galería
          </button>
          <button
            type="button"
            className={`btn btn-sm ${paginaActiva === 4 ? 'btn-success fw-bold' : 'btn-outline-light'}`}
            onClick={() => setPaginaActiva(4)}
          >
            4. Estados
          </button>
          <button
            type="button"
            className={`btn btn-sm ${paginaActiva === 5 ? 'btn-success fw-bold' : 'btn-outline-light'}`}
            onClick={() => setPaginaActiva(5)}
          >
            5. Deseos
          </button>
        </div>
      </nav>

      <main className="container my-4 flex-grow-1">
        <div className="row g-4">
          <section className="col-lg-9">
            {paginaActiva === 1 && (
              <div>
                <div className="p-4 bg-white rounded shadow-sm border mb-4">
                  <h2 className="text-danger mb-2">¡Bienvenidos a la Navidad!</h2>
                  <p className="text-secondary mb-0">
                    Es un tiempo para renovar la fe en Dios, amar a los demás, y poner en alto el amor y paz. Para ello es fundamental compartir con los hijos los valores y enseñarles que la felicidad no solo está en los obsequios y en los regalos materiales. Lo primordial es disfrutar con alegría y espiritualidad.
                  </p>
                </div>

                <div className="row g-3">
                  <div className="col-md-6">
                    <TarjetaNavidad
                      etiqueta="Tradición"
                      titulo="Luces y Encuentro"
                      descripcion="El encendido de luces y la reunión familiar marcan el inicio de las celebraciones de fin de año."
                    />
                  </div>
                  <div className="col-md-6">
                    <TarjetaNavidad
                      etiqueta="Celebración"
                      titulo="Música y Compartir"
                      descripcion="Villancicos, cenas compartidas y buenos deseos acompañan cada encuentro navideño."
                    />
                  </div>
                </div>
              </div>
            )}

            {paginaActiva === 2 && (
              <div className="bg-white p-4 rounded shadow-sm border">
                <h2 className="text-danger mb-3">Carrusel Navideño </h2>
                <div id="carruselNavidad" className="carousel slide" data-bs-ride="carousel">
                  <div className="carousel-indicators">
                    <button
                      type="button"
                      data-bs-target="#carruselNavidad"
                      data-bs-slide-to="0"
                      className="active"
                      aria-current="true"
                      aria-label="Slide 1"
                    />
                    <button
                      type="button"
                      data-bs-target="#carruselNavidad"
                      data-bs-slide-to="1"
                      aria-label="Slide 2"
                    />
                    <button
                      type="button"
                      data-bs-target="#carruselNavidad"
                      data-bs-slide-to="2"
                      aria-label="Slide 3"
                    />
                  </div>

                  <div className="carousel-inner rounded">
                    <div className="carousel-item active">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTH-P9azWwmejGn2v14-mWRW76Yqj7eAlMQYcfvucialw&s=10"
                        className="d-block w-100"
                        alt="Decoración navideña 1"
                      />
                      <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                        <h5>Nochebuena</h5>
                        <p>Momentos especiales en familia.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQaism5Mf0fyb79xZubi_nSREzd-Pu6pACfRjkbt0ZDSg&s=10"
                        className="d-block w-100"
                        alt="Decoración navideña 2"
                      />
                      <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                        <h5>Luces de Diciembre</h5>
                        <p>Iluminando la temporada festiva.</p>
                      </div>
                    </div>
                    <div className="carousel-item">
                      <img
                        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRLhsZCa66UNwKUN4oJBQDBdyAdgoeqZZ5kXgf1Bq4k_Q&s=10"
                        className="d-block w-100"
                        alt="Decoración navideña 3"
                      />
                      <div className="carousel-caption d-none d-md-block bg-dark bg-opacity-50 rounded p-2">
                        <h5>Espíritu Festivo</h5>
                        <p>Alegría y gratitud para cerrar el año.</p>
                      </div>
                    </div>
                  </div>

                  <button
                    className="carousel-control-prev"
                    type="button"
                    data-bs-target="#carruselNavidad"
                    data-bs-slide="prev"
                  >
                    <span className="carousel-control-prev-icon" aria-hidden="true" />
                    <span className="visually-hidden">Anterior</span>
                  </button>
                  <button
                    className="carousel-control-next"
                    type="button"
                    data-bs-target="#carruselNavidad"
                    data-bs-slide="next"
                  >
                    <span className="carousel-control-next-icon" aria-hidden="true" />
                    <span className="visually-hidden">Siguiente</span>
                  </button>
                </div>
              </div>
            )}

            {paginaActiva === 3 && (
              <div className="bg-white p-4 rounded shadow-sm border">
                <h2 className="text-danger mb-3">Grilla Navideña (6 Imágenes)</h2>
                <div className="row g-3">
                  {IMAGENES_GRILLA.map((img) => (
                    <div className="col-6 col-md-4" key={img.id}>
                      <div className="card h-100 shadow-sm">
                        <img
                          src={img.src}
                          className="card-img-top"
                          alt={img.alt}
                          style={{ height: '160px', objectFit: 'cover' }}
                        />
                        <div className="card-body p-2">
                          <p className="card-text small text-center mb-0">{img.alt}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {paginaActiva === 4 && (
              <div>
                <h2 className="text-danger mb-3">Componente con Estados</h2>
                <ContadorRegalos />
              </div>
            )}

            {paginaActiva === 5 && (
              <div className="bg-white p-4 rounded shadow-sm border">
                <h2 className="text-danger mb-2">Muro de Deseos Navideños</h2>
                <p className="text-secondary">Escribe un deseo para esta Navidad y añádelo a la lista.</p>

                <form className="d-flex gap-2 mb-3" onSubmit={agregarDeseo}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Ej. Viajar y compartir con amigos..."
                    value={deseo}
                    onChange={(e) => setDeseo(e.target.value)}
                  />
                  <button type="submit" className="btn btn-danger">
                    Publicar
                  </button>
                </form>

                <ul className="list-group">
                  {deseosGuardados.map((item, idx) => (
                    <li className="list-group-item" key={idx}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          <aside className="col-lg-3">
            <div className="bg-white p-3 rounded shadow-sm border">
              <h5 className="text-dark border-bottom pb-2 mb-3">Redes Sociales</h5>
              <div className="d-flex flex-column gap-2">
                <a
                  href="https://www.facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-primary btn-sm text-start"
                >
                  Facebook
                </a>
                <a
                  href="https://www.instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-danger btn-sm text-start"
                >
                  Instagram
                </a>
                <a
                  href="https://www.youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark btn-sm text-start"
                >
                  YouTube
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-secondary btn-sm text-start"
                >
                  GitHub
                </a>
              </div>
            </div>
          </aside>
        </div>
      </main>
      <footer className="bg-dark text-white text-center py-3 px-3 mt-auto">
        <p className="mb-0 fw-semibold">Gabriel Anthony Condori Silicuana — Tarea Navidad</p>
      </footer>
    </div>
  );
}

export default App;
