import { useState } from "react";
import "./Canchas.css";

function Canchas() {
  const [canchaSeleccionada, setCanchaSeleccionada] =
    useState<string>("");

  const canchas = [
    {
      nombre: "Cancha Fútbol 5",
      descripcion: "Ideal para partidos rápidos entre amigos.",
      precio: 50000,
    },
    {
      nombre: "Cancha Fútbol 7",
      descripcion: "Perfecta para un juego más táctico y dinámico.",
      precio: 70000,
    },
    {
      nombre: "Cancha Fútbol 11",
      descripcion: "La experiencia completa del fútbol.",
      precio: 100000,
    },
  ];

  return (
    <section className="canchas-container">
      <h2>⚽ Nuestras Canchas</h2>

      <p>Selecciona una cancha para ver su información.</p>

      <div className="canchas-grid">
        {canchas.map((cancha) => (
          <div className="cancha-card" key={cancha.nombre}>
            <h3>{cancha.nombre}</h3>

            <p>{cancha.descripcion}</p>

            <p>
              <strong>Precio:</strong> $
              {cancha.precio.toLocaleString("es-CO")}
            </p>

            <button
              onClick={() =>
                setCanchaSeleccionada(cancha.nombre)
              }
              className="cancha-button"
            >
              Seleccionar
            </button>
          </div>
        ))}
      </div>

      {canchaSeleccionada && (
        <div className="cancha-seleccionada">
          <h3>✅ Cancha seleccionada</h3>

          <p>
            Has seleccionado:{" "}
            <strong>{canchaSeleccionada}</strong>
          </p>
        </div>
      )}
    </section>
  );
}

export default Canchas;