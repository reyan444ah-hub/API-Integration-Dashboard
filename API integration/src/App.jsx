import { Children, useState } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './layout/mainlayout'
import Home from './pages/home'
import Services from './pages/services'
import Dashboard from './pages/dashboard'
import './App.css'
import Login from './pages/login'

function App() {
  const routes = createBrowserRouter([
    { path: "/" , element: <Layout/>,
      children:[
        {index : true , element:< Home/>},
        { path:"/services" , element: <Services/>},
        { path:"/dashboard" , element: <Dashboard/>},
        {path:"/login" , element: <Login/>}
      ],

    },
  ])
  return (
    <RouterProvider router={routes}/>
  )
}

export default App
