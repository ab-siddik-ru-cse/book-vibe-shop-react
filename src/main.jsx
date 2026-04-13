import { Component, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/Layout';
import Hero from './components/Hero';
import Error from './components/Error';

const router = createBrowserRouter([

  {
    path: '/',
    Component: Layout,
    children:[
      {
        index:'true',
        Component: Hero,
      },
    ],
    
    errorElement:<Error/>
  },

]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}></RouterProvider>
  </StrictMode>,
)
