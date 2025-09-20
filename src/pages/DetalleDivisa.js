import { Link, useLocation, useParams } from 'react-router-dom'

export const DetalleDivisa = () => {
  const { parametro } = useParams(); // Recibe el parámetro de la URL
  const location = useLocation(); // Hook para acceder al estado enviado
  const { divisa } = location.state || {}; // Recibe el objeto divisa si fue enviado


  console.log('Parámetro recibido:', parametro);
  console.log('Divisa recibida:', divisa);

  return (
    
    <div className='border p-3 my-5 text-center'>
        <nav className="my-5 text-center fs-4">
            <Link to="/">Volver a Inicio</Link>
        </nav>

        {divisa ? (
            <>
                <p>Codigo Recibido como parámetro: {parametro}</p>
                <p><strong>Código:</strong> {divisa.codigo}</p>
                <p><strong>Nombre:</strong> {divisa.nombre}</p>
                <p><strong>Unidad:</strong> {divisa.unidad}</p>
                <p><strong>Valor:</strong> {divisa.valor}</p>     
            </>
        ) : (
            <p>No se recibió información de la divisa.</p>
        )}
    </div>
    
  )
}
