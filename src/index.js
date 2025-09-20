import React from 'react';
import ReactDOM from 'react-dom/client'; // React 18
import './index.css';

import { Detalle } from './pages/Detalle'; // Importa la página Detalle
import { Home } from './pages/Home'; // Importa la página Home
 
// Import Bootstrap CSS
import 'bootstrap/dist/css/bootstrap.min.css';

// React Router
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";

// Context
import { ConversionProvider } from './context/ConversionContext';
import { DetalleDivisa } from './pages/DetalleDivisa';


// Crea el enrutador con tus rutas
const router = createBrowserRouter([
  { 
    path: "/", // Ruta para la página de inicio
    element: <Home />,
  },
  {
    path: "/detalle", // Ruta para la página de detalles
    element: <Detalle />,
  },
  {
    path: "/detalle-divisa/:parametro", // Nueva ruta con parámetro
    element: <DetalleDivisa />, // Puedes usar otro componente si lo prefieres
  },
]);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ConversionProvider>
      <RouterProvider router={router} /> 
    </ConversionProvider>
  </React.StrictMode>
);