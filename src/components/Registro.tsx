import "./Registro.css";
import { useState, type ChangeEvent, type FormEvent } from "react";

function Registro() {
  const [nombre, setNombre] = useState<string>("");
  const [correo, setCorreo] = useState<string>("");
  const [telefono, setTelefono] = useState<string>("");
  const [mensaje, setMensaje] = useState<string>("");

  const manejarNombre = (e: ChangeEvent<HTMLInputElement>) => {
    setNombre(e.target.value);
  };

  const manejarCorreo = (e: ChangeEvent<HTMLInputElement>) => {
    setCorreo(e.target.value);
  };

  const manejarTelefono = (e: ChangeEvent<HTMLInputElement>) => {
    setTelefono(e.target.value);
  };

  const manejarRegistro = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!nombre || !correo || !telefono) {
      setMensaje("Por favor complete todos los campos.");
      return;
    }

    setMensaje(`¡Registro exitoso, ${nombre}!`);
  };

  return (
    <section className="registro-container">
      <div className="registro-card">
        <h2>⚽ Crear cuenta</h2>

        <p>Regístrate en FutbolZone</p>

        <form onSubmit={manejarRegistro}>
          <div className="form-group">
            <label>Nombre completo</label>

            <input
              type="text"
              value={nombre}
              onChange={manejarNombre}
              placeholder="Ingrese su nombre"
            />
          </div>

          <div className="form-group">
            <label>Correo electrónico</label>

            <input
              type="email"
              value={correo}
              onChange={manejarCorreo}
              placeholder="Ingrese su correo"
            />
          </div>

          <div className="form-group">
            <label>Teléfono</label>

            <input
              type="tel"
              value={telefono}
              onChange={manejarTelefono}
              placeholder="Ingrese su teléfono"
            />
          </div>

          <button type="submit" className="registro-button">
            Registrarse
          </button>
        </form>

        {nombre && (
          <div className="registro-preview">
            <h3>Datos ingresados</h3>

            <p>
              <strong>Nombre:</strong> {nombre}
            </p>

            <p>
              <strong>Correo:</strong> {correo}
            </p>

            <p>
              <strong>Teléfono:</strong> {telefono}
            </p>
          </div>
        )}

        {mensaje && (
          <p className="registro-message">
            {mensaje}
          </p>
        )}
      </div>
    </section>
  );
}

export default Registro;