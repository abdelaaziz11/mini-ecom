import React from 'react'
import { NavLink, Outlet } from 'react-router'

const Layout = () => {
  return (
    <>
        <nav className='navbar' style={{display: 'flex', justifyContent:"space-around", alignItems:"center"}}>
            <h1 className='logo' style={{fontSize: "40px", fontWeight:"900"}}>Shop</h1>
            <ul className='nav-items' style={{ display:'flex',gap:"20px"}}>
                {/**<NavLink to={'/'}>Home</NavLink>
                 <NavLink to={'/products/add'}>Create Products</NavLink>*/}
                {/* <NavLink to={'/products'}>Products</NavLink> 
                <NavLink to={'/products'}>Products Page</NavLink>
                <NavLink to={'/card'}>Card</NavLink>*/}
            </ul>
            {/* <button className='btn-login'>Login</button> */}
        </nav>
        <Outlet/>

    </>
  )
}

export default Layout