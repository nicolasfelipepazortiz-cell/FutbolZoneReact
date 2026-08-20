import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../store/store";
import { obtenerNotificaciones } from "../store/notificationSlice";
import "./Notificaciones.css";

function Notificaciones() {
  const dispatch = useDispatch<AppDispatch>();

  const { notificaciones, cargando, error } = useSelector(
    (state: RootState) => state.notificaciones
  );

  useEffect(() => {
    dispatch(obtenerNotificaciones());
  }, [dispatch]);

  return (
    <section className="notificaciones-section" id="notificaciones">
      <div className="notificaciones-container">

        <div className="notificaciones-header">
          <div>
            <span className="notificaciones-subtitulo">
              FUTBOLZONE
            </span>

            <h2>🔔 Notificaciones</h2>

            <p>
              Mantente informado sobre tus canchas y reservas.
            </p>
          </div>

          <div className="notificaciones-contador">
            {notificaciones.length}
          </div>
        </div>

        {cargando && (
          <div className="notificaciones-estado">
            <div className="loader"></div>
            <p>Cargando notificaciones...</p>
          </div>
        )}

        {error && !cargando && (
          <div className="notificacion-error">
            <span>❌</span>
            <div>
              <strong>No se pudieron cargar las notificaciones</strong>
              <p>{error}</p>
            </div>
          </div>
        )}

        {!cargando && !error && notificaciones.length === 0 && (
          <div className="notificaciones-vacias">
            <div className="vacio-icono">🔔</div>

            <h3>No hay notificaciones</h3>

            <p>
              Cuando haya información importante aparecerá aquí.
            </p>
          </div>
        )}

        {!cargando && !error && notificaciones.length > 0 && (
          <div className="notificaciones-lista">
            {notificaciones.map((notificacion) => (
              <div
                className="notificacion-card"
                key={notificacion.id}
              >
                <div className="notificacion-icono">
                  🔔
                </div>

                <div className="notificacion-contenido">
                  <div className="notificacion-top">
                    <span className="notificacion-tipo">
                      {notificacion.tipo}
                    </span>

                    <span className="notificacion-punto">
                      ●
                    </span>
                  </div>

                  <p>{notificacion.mensaje}</p>

                  <small>
                    Información de FutbolZone
                  </small>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
}

export default Notificaciones;