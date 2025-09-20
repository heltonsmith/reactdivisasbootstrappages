import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

// Componente para mostrar el resultado de la conversión
export const Resultado = ({ resultado }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const clickMostrarDetalles = () => {
    setLoading(true); // Muestra el spinner
    setTimeout(() => {
      navigate('/detalle');
    }, 700); // Espera 700ms antes de navegar
  };

  return (
    <div className='border p-3 my-5'>
      <h2>Componente Resultado</h2>
      <p className='fw-bold'>
        El resultado de la conversión es: <strong className='text-primary'>{resultado}</strong>
      </p>
      <button className='btn btn-outline-primary' onClick={clickMostrarDetalles}>
        Mostrar Detalles de Conversión y Moneda ${resultado}
      </button>
      {loading && (
        <div className="mt-3">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Cargando...</span>
          </div>
        </div>
      )}
    </div>
  );
}
