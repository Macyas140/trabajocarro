import Navbar from "./components/navbar"
import Catalogo from "./components/catalogo"
import Carrito from "./components/carrito"
import Catacarr from "./components/catacarr"
import { BrowserRouter } from "react-router"
import ProductosProvider from "./context/productos"

function App() {

  return (
    <>
      <BrowserRouter>
        <ProductosProvider>
          <Navbar />
          <Catacarr></Catacarr>
        </ProductosProvider>
      </BrowserRouter>
    </>
  )
}

export default App
