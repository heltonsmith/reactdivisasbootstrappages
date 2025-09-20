import React from 'react'
import { Link } from "react-router-dom"; // Si usas rutas anidadas

export const Menu = () => {
  return (
        <>
            <nav className="my-5 text-center fs-4">
                <Link to="/">Inicio</Link> |{" "}
                <Link to="/detalle">Detalles conversión</Link>
            </nav>
        </>
  )
}
