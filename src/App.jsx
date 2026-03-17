import React from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from './Components/Home'
import Paste from './Components/Paste'
import Viewpage from './Components/Viewpage'


const router = createBrowserRouter([
  {
    path: '/',
    element: <div>
      <Navbar />
      <Home />
    </div>
  },
  {
    path: 'paste',
    element: <div>
      <Navbar />
      <Paste />
    </div>
  },
  {
    path: "paste/:id",
    element: <div>
         <Navbar />
        <Viewpage />
    </div>
  }
])

 
const App = () => {
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  )
}

export default App

 