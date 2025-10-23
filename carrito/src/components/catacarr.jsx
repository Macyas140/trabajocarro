import React from 'react'
import Carrito from './carrito'
import Catalogo from './catalogo'
import Agregaritem from './agregaritem'
import { Routes, Route } from 'react-router'


export default function Catacarr() {
    
    return (

        <div>
            {/*
            <Agregaritem setProduct={setProduct} products={products}/>
            <Catalogo products={products} onClick={agregar}></Catalogo>
            <Carrito products={productsCarr} onClick={eliminar}></Carrito>
           */ }
            <Routes>
                <Route path='/agregar' element={<Agregaritem  />} />
                <Route path='/' element={<Catalogo ></Catalogo>} />
                <Route path='/carrito' element={<Carrito ></Carrito>} />
            </Routes>
        </div>
    )
}
