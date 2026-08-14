import { useState } from "react";
import "./Navegacion.css";

function Navegacion() {
  const [menuAbierto, setMenuAbierto] = useState<boolean>(false);

  return (
    <nav className="navegacion">

      {/* Botón del menú para celular */}
      <button
        className="menu-button"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        ☰
      </button>

      {/* Opciones del menú */}
      <ul className={menuAbierto ? "menu abierto" : "menu"}>

        <li>
          <a href="#inicio">Inicio</a>
        </li>

        <li>
          <a href="#quienes-somos">Quiénes somos</a>
        </li>

        <li>
          <a href="#servicios">Servicios</a>
        </li>

        <li>
          <a href="#beneficios">Beneficios</a>
        </li>

        <li>
          <a href="#galeria">Galería</a>
        </li>

        <li>
          <a href="#testimonios">Testimonios</a>
        </li>

      </ul>
    </nav>
  );
}

export default Navegacion;