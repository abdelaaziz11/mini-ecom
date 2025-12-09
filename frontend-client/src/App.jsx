import { useState } from 'react'
import './App.css'
import { Route, Routes } from 'react-router'
import Layout from './Layout'
import Home from './Pages/Home'

import Card from './Pages/Card'
//import Products from './components/Products'
import AddProductForm from './components/AddProductForm'
import ProductsPage from './components/ProductsPage'

function App() {

  return (
    <>
      <Routes>
        <Route path='/' element={<Layout/>} >
          <Route index element={<ProductsPage/>} />
          <Route path='products' element={<ProductsPage/>} />
          {/* <Route path='products/add' element={<AddProductForm />} /> */}
          <Route path='card' element={<Card/>} />
        </Route>
      </Routes>
    </>
  )
}

export default App;