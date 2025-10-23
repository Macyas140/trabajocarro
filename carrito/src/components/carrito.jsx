import React from 'react'
import { useProductos } from '../context/productos'

export default function Carrito() {
  const {productsCarr,eliminar}=useProductos();
  
  return (
    <div className=' flex flex-wrap bg-blue-500 w-dvw gap-2'>
      {productsCarr.map((product) => (
        <div key={product.id} className=' flex justify-center shadow-md shadow-gray-50 border border-gray-300 w-1/4 bg-white  rounded '>

          <h1>{product.nombre}</h1>
          <p className=' text-gray-500 mr-1 ml-1'>  cant: {product.cantidad}</p>

          <button onClick={()=>eliminar(product.id)} className=' m-1 w-5 h-5  flex items-center justify-center rounded cursor-pointer text-red-500 hover:text-red-800 active:text-red-950'>X</button>
        </div>
      ))}


    </div>
  )
}
