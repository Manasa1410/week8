import React from 'react'
import {createBrowserRouter,RouterProvider} from "react-router"
import RootLayout from './components/RootLayout'
import Home from './components/Home'
import ContactUs from './components/ContactUs'
import ProductList from './components/ProductList'
import Product from './components/Product'

function App() {
  const routerObj = createBrowserRouter([
    {
       path:"/",
       element:<RootLayout />,
       children:[
        {
          path:"",
          element:<Home/>
        },
        {
          path:"productlist",
          element:<ProductList/>
        },
        {
          path:"contactus",
          element:<ContactUs/>
        },
        {
          path:"product",
          element:<Product/>
        }
       ]
    }
  ])
  return (
    <RouterProvider router={routerObj} />
  )
}

export default App