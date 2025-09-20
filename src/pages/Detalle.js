import React, { useContext } from 'react';
import { Menu } from '../components/partes-web-comunes/Menu';
import { ConversionContext } from '../context/ConversionContext';

export const Detalle = () => {
  const { conversion } = useContext(ConversionContext);

  return (
    <div className='border p-3 my-5 text-center'>
        <Menu /> {/* Incluye el menú de navegación */}
        

        {conversion.valor ? (
        <>
            <h2 className='border-bottom border-primary mb-5 pb-5'>Detalle última Conversión</h2>
            <p><strong>Resultado:</strong> {conversion.valor}</p>
            <p><strong>Moneda:</strong> {conversion.moneda}</p>
        </>
        ) : (
            <p>No hay conversiones aún</p>
        )}

    </div>
  );
};

