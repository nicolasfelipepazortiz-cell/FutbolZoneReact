import { useState } from "react";
import "./App.css";

import Navegacion from "./components/Navegacion";
import Login from "./components/Login";
import Registro from "./components/Registro";
import Canchas from "./components/Canchas";
import Servicios from "./components/Servicios";
import Notificaciones from "./components/Notificaciones";
import Reservas from "./components/Reservas";

function App() {
  const [mostrarLogin, setMostrarLogin] =
    useState<boolean>(false);

  const [mostrarRegistro, setMostrarRegistro] =
    useState<boolean>(false);

  return (
    <>
      {/* HEADER */}

      <header>

        <div className="logo">
          <h1>⚽ FutbolZone</h1>
        </div>

        <Navegacion />

        <div className="header-buttons">

          <button
            className="btn btn-login"
            onClick={() =>
              setMostrarLogin(!mostrarLogin)
            }
          >
            {mostrarLogin
              ? "Cerrar"
              : "Iniciar Sesión"}
          </button>

          <button
            className="btn btn-register"
            onClick={() =>
              setMostrarRegistro(
                !mostrarRegistro
              )
            }
          >
            {mostrarRegistro
              ? "Cerrar"
              : "Registrarse"}
          </button>

        </div>

      </header>

      {/* CONTENIDO */}

      <main>

        {/* BANNER */}

        <section
          id="inicio"
          className="banner"
        >

          <div className="banner-content">

            <h2>
              Reserva tu cancha sintética
            </h2>

            <p>
              La mejor experiencia en fútbol
              5, 7 y 11
            </p>

            <a
              href="#canchas"
              className="btn-primary"
            >
              ⚽ ¡Reserva ahora!
            </a>

          </div>

        </section>

        {/* LOGIN */}

        {mostrarLogin && (
          <Login />
        )}

        {/* REGISTRO */}

        {mostrarRegistro && (
          <Registro />
        )}

        {/* CANCHAS */}

        <Canchas />

        {/* SERVICIOS */}

        <Servicios />

        {/* NOTIFICACIONES */}

        <Notificaciones />

        {/* RESERVAS */}

        <Reservas />

        {/* QUIÉNES SOMOS */}

        <section
          id="quienes-somos"
          className="section quienes-section"
        >

          <h2>
            ¿Quiénes somos?
          </h2>

          <p className="quienes-texto">
            Somos FutbolZone, un complejo
            deportivo dedicado a ofrecer
            canchas sintéticas de excelente
            calidad para disfrutar del fútbol
            con amigos, familia y equipos
            deportivos.
          </p>

          <p className="quienes-texto">
            Contamos con instalaciones
            modernas, espacios cómodos y un
            equipo comprometido con brindar
            una excelente experiencia a
            nuestros clientes.
          </p>

        </section>

        {/* BENEFICIOS */}

        <section
          id="beneficios"
          className="section beneficios-section"
        >

          <h2>
            ✅ Beneficios
          </h2>

          <div className="beneficios-grid">

            <div className="beneficio-card">

              <h3>
                💡 Iluminación LED
              </h3>

              <p>
                Disfruta tus partidos con
                excelente iluminación.
              </p>

            </div>

            <div className="beneficio-card">

              <h3>
                🌱 Césped de calidad
              </h3>

              <p>
                Canchas con césped sintético
                preparado para tus partidos.
              </p>

            </div>

            <div className="beneficio-card">

              <h3>
                🚿 Vestuarios
              </h3>

              <p>
                Espacios cómodos para
                cambiarte después del partido.
              </p>

            </div>

            <div className="beneficio-card">

              <h3>
                🅿️ Parqueadero
              </h3>

              <p>
                Espacio para estacionar
                durante tu visita.
              </p>

            </div>

          </div>

        </section>

      </main>

      {/* FOOTER */}

      <footer>

        <p>
          © 2026 FutbolZone - Todos los
          derechos reservados.
        </p>

        <p>
          📧 contacto@futbolzone.com
        </p>

        <p>
          ⚽ Tu cancha, tu equipo, tu pasión.
        </p>

      </footer>
    </>
  );
}

export default App;