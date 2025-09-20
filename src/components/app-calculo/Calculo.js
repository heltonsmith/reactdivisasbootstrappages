import React, { useContext, useState } from 'react'
import { ConversionContext } from '../../context/ConversionContext';
import { Resultado } from './Resultado';
import { Divisas } from './Divisas';


export const Calculo = () => {
  const [loading, setLoading] = useState(false); // Estado para manejar la carga

  const { conversion, setConversion } = useContext(ConversionContext); // Contexto para la conversión

  let clp = 0; // Variable para almacenar el valor ingresado

  // Función para convertir CLP a USD
  const convertir = async () => {
    clp = document.getElementById('clp-input').value;
    
    setLoading(true); // Inicia el estado de carga
    
    try {
      const res = await fetch('https://mindicador.cl/api'); // Llamada a la API
      const data = await res.json(); // Parseo de la respuesta JSON
      console.log(data); // Verifica la estructura de los datos
      const dolar = data.dolar.valor; // Accede al valor del dólar
      const conversion = (clp / dolar).toFixed(2); // Realiza la conversión
      setConversion({ valor: conversion, moneda: 'USD' });
    } catch (error) {  // Manejo de errores
      setConversion({ error: 'Error al consultar la API' });
      console.error('Error fetching data:', error);
    }

    setLoading(false); // Finaliza el estado de carga
  };

  // Renderizado del componente
  return (
    <div className='m-5 p-5 border'>
        <h2 className='border-bottom border-primary'>Componente Calculo</h2>
        <p>Aquí se realizará el cálculo de divisas.</p>

        <input
          id='clp-input'
          type="text"
          placeholder="Pesos Chilenos CLP"
          className='form-control mb-3'
        />

        <button onClick={convertir} className='btn btn-primary btn-lg w-100'>
          {loading ? 'Convirtiendo...' : 'Convertir'}
        </button>

        <Resultado resultado={conversion.valor} className='mt-5' />
        <Divisas className='mt-5' /> 
    </div>
  )
}
