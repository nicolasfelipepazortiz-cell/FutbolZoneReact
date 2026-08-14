import "./Login.css";
import { useState, type ChangeEvent, type FormEvent } from "react";

function Login() {
  const [correo, setCorreo] = useState<string>("");
  const [contrasena, setContrasena] = useState<string>("");
  const [mostrarContrasena, setMostrarContrasena] =
    useState<boolean>(false);
  const [mensaje, setMensaje] = useState<string>("");

  const manejarCorreo = (e: ChangeEvent<HTMLInputElement>) => {
    setCorreo(e.target.value);
  };

  const manejarContrasena = (e: ChangeEvent<HTMLInputElement>) => {
    setContrasena(e.target.value);
  };

  const manejarEnvio = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (correo === "" || contrasena === "") {
      setMensaje("Por favor complete todos los campos.");
      return;
    }

    setMensaje(`Bienvenido a FutbolZone, ${correo}`);
  };

  return (
    <section className="login-container">
      <div className="login-card">
        <h2>⚽ Iniciar Sesión</h2>

        <p>Ingresa a tu cuenta de FutbolZone</p>

        <form onSubmit={manejarEnvio}>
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
            <label>Contraseña</label>

            <input
              type={mostrarContrasena ? "text" : "password"}
              value={contrasena}
              onChange={manejarContrasena}
              placeholder="Ingrese su contraseña"
            />
          </div>

          <button
            type="button"
            className="show-password"
            onClick={() =>
              setMostrarContrasena(!mostrarContrasena)
            }
          >
            {mostrarContrasena
              ? "Ocultar contraseña"
              : "Mostrar contraseña"}
          </button>

          <button type="submit" className="login-button">
            Iniciar Sesión
          </button>
        </form>

        {correo && (
          <p className="dynamic-data">
            Correo ingresado: <strong>{correo}</strong>
          </p>
        )}

        {mensaje && (
          <p className="login-message">
            {mensaje}
          </p>
        )}
      </div>
    </section>
  );
}

export default Login;