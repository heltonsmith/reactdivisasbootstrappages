import React, { createContext, useState } from 'react';

export const ConversionContext = createContext();

export const ConversionProvider = ({ children }) => {
  const [conversion, setConversion] = useState({ valor: null, moneda: null});

  return (
    <ConversionContext.Provider value={{ conversion, setConversion }}>
      {children}
    </ConversionContext.Provider>
  );
};