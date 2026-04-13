import React from 'react'
import Navbar from './NavBar'
import { Outlet } from 'react-router'
import BookList from './BookList'

const Layout = () => {
  return (
    <div>
        <Navbar/>
        <Outlet/>
    </div>
  )
}

export default Layout
