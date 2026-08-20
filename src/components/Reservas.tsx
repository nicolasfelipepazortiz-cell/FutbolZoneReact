import { useEffect, useState } from "react";
import api from "../services/api";
import "./Reservas.css";

interface Cancha {
  id: number;
  nombre: string;
  tipo: string;
  precio_hora: number;
  capacidad: number;
  iluminacion: boolean;
  techo: boolean;
  activa: boolean;
}

function Reservas() {
  const [canchas, setCanchas] = useState<Cancha[]>([]);

  const [canchaId, setCanchaId] = useState<number>(0);
  const [fecha, setFecha] = useState("");
  const [horaInicio, setHoraInicio] = useState("");
  const [horaFin, setHoraFin] = useState("");
  const [notas, setNotas] = useState("");

  const [mensaje, setMensaje] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  useEffect(() => {
    cargarCanchas();
  }, []);

  const cargarCanchas = async () => {
    try {
      const respuesta = await api.get("/api/canchas/?activas=true");

      setCanchas(respuesta.data.data || []);
    } catch (error) {
      console.error("Error cargando canchas:", error);
      setError("No se pudieron cargar las canchas.");
    }
  };

  const crearReserva = async (e: React.FormEvent) => {
    e.preventDefault();

    setMensaje("");
    setError("");

    if (canchaId === 0) {
      setError("Selecciona una cancha.");
      return;
    }

    if (!fecha) {
      setError("Selecciona una fecha.");
      return;
    }

    if (!horaInicio || !horaFin) {
      setError("Selecciona las horas de inicio y finalización.");
      return;
    }

    if (horaFin <= horaInicio) {
      setError(
        "La hora de finalización debe ser después de la hora de inicio."
      );
      return;
    }

    setCargando(true);

    try {
      const datosReserva = {
        cancha_id: canchaId,
        fecha: fecha,
        hora_inicio: `${horaInicio}:00`,
        hora_fin: `${horaFin}:00`,
        notas: notas || "",
      };

      console.log("Datos enviados:", datosReserva);

      const respuesta = await api.post(
        "/api/reservas/",
        datosReserva
      );

      console.log("Reserva creada:", respuesta.data);

      setMensaje("✅ ¡Reserva creada correctamente!");

      setCanchaId(0);
      setFecha("");
      setHoraInicio("");
      setHoraFin("");
      setNotas("");
    } catch (error: any) {
      console.error("Error creando reserva:", error);

      if (error.response?.status === 422) {
        console.log(
          "Detalles de validación:",
          error.response.data
        );

        setError(
          "❌ Los datos enviados no son válidos. Revisa los datos."
        );
      } else if (error.response?.data?.message) {
        setError(
          `❌ ${error.response.data.message}`
        );
      } else {
        setError("❌ No se pudo crear la reserva.");
      }
    } finally {
      setCargando(false);
    }
  };

  return (
    <section
      id="reservas"
      className="reservas-section"
    >
      <div className="reservas-container">

        <div className="reservas-header">
          <span className="reservas-icono">⚽</span>

          <h2>
            Reserva tu cancha
          </h2>

          <p>
            Elige la cancha, fecha y horario
            para disfrutar tu partido.
          </p>
        </div>

        <form
          className="reserva-form"
          onSubmit={crearReserva}
        >

          {/* CANCHA */}

          <div className="form-grupo">
            <label htmlFor="cancha">
              ⚽ Cancha
            </label>

            <select
              id="cancha"
              value={canchaId}
              onChange={(e) =>
                setCanchaId(Number(e.target.value))
              }
            >
              <option value={0}>
                Selecciona una cancha
              </option>

              {canchas.map((cancha) => (
                <option
                  key={cancha.id}
                  value={cancha.id}
                >
                  {cancha.nombre} - $
                  {cancha.precio_hora.toLocaleString(
                    "es-CO"
                  )} / hora
                </option>
              ))}
            </select>
          </div>

          {/* FECHA */}

          <div className="form-grupo">
            <label htmlFor="fecha">
              📅 Fecha
            </label>

            <input
              id="fecha"
              type="date"
              value={fecha}
              min={
                new Date()
                  .toISOString()
                  .split("T")[0]
              }
              onChange={(e) =>
                setFecha(e.target.value)
              }
            />
          </div>

          {/* HORARIOS */}

          <div className="horarios-grid">

            <div className="form-grupo">
              <label htmlFor="horaInicio">
                🕐 Hora de inicio
              </label>

              <input
                id="horaInicio"
                type="time"
                value={horaInicio}
                onChange={(e) =>
                  setHoraInicio(e.target.value)
                }
              />
            </div>

            <div className="form-grupo">
              <label htmlFor="horaFin">
                🕐 Hora de finalización
              </label>

              <input
                id="horaFin"
                type="time"
                value={horaFin}
                onChange={(e) =>
                  setHoraFin(e.target.value)
                }
              />
            </div>

          </div>

          {/* NOTAS */}

          <div className="form-grupo">
            <label htmlFor="notas">
              📝 Notas
            </label>

            <textarea
              id="notas"
              value={notas}
              onChange={(e) =>
                setNotas(e.target.value)
              }
              placeholder="Ej: Partido con amigos..."
            />
          </div>

          {/* BOTÓN */}

          <button
            className="btn-reserva"
            type="submit"
            disabled={cargando}
          >
            {cargando
              ? "⏳ Creando reserva..."
              : "⚽ Confirmar reserva"}
          </button>

          {/* MENSAJE */}

          {mensaje && (
            <div className="mensaje-exito">
              {mensaje}
            </div>
          )}

          {error && (
            <div className="mensaje-error">
              {error}
            </div>
          )}

        </form>

      </div>
    </section>
  );
}

export default Reservas;