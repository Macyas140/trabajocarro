import React from 'react'
import { useNavigate } from 'react-router'


export default function Navbar() {
  const nav=useNavigate();
  return (
    <div className=' flex flex-wrap justify-center bg-blue-900 text-white hover:text-red-400 cursor-pointer'>
      <a onClick={()=>nav('/agregar')}><p className='text-white text-2xl mr-3'>Agregar Producto</p></a>
      <a onClick={()=>nav('/')}><p className='text-white text-3xl padding'>Catalogo</p></a>
      <a onClick={()=>nav('/carrito')}><p className='text-white text-2xl ml-3'>Carrito de Compras</p></a>
    </div>
  )
}

