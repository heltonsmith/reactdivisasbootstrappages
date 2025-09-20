import { Header } from '../components/partes-web-comunes/Header'
import { Calculo } from '../components/app-calculo/Calculo'
import { Menu } from '../components/partes-web-comunes/Menu'

export const Home = () => {
  return (
    <div className="container text-center">
        <Menu /> {/* Incluye el menú de navegación */}
        <Header /> {/* Incluye el encabezado */}
        <Calculo /> {/* Incluye el componente de cálculo */}
    </div>
  )
}
