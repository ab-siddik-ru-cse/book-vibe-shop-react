import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Navbar from './components/NavBar';

const router = createBrowserRouter([

  {
    path: '/',
    Component: Navbar
  },
  {
    path: '/about',
    element: 'About'
  },

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
