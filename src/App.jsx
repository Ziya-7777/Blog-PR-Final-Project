import React from 'react'
import Navbar from './Components/Navbar'
import { Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import BlogDetails from './Pages/BlogDetails'
import ProtectedRoute from './Components/ProtectedRoute'
import CreateBlog from './Pages/CreateBlog'
import EditBlog from './Pages/EditBlog'
import Dashboard from './Pages/Dashboard'


const App = () => {
  return (
    <>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/blog/:id' element={<BlogDetails/>}/>
        <Route path='/Login' element={<Login/>}/>
        <Route path='/Register' element={<Register/>}/>
        <Route 
        path='/CreateBlog' 
        element={<ProtectedRoute> 
          <CreateBlog/> 
          </ProtectedRoute>}/>
        <Route 
        path='/EditBlog/:id' 
        element={<ProtectedRoute>
          <EditBlog/> 
          </ProtectedRoute>}/>
        <Route 
        path='/Dashboard' 
        element={<ProtectedRoute>
          <Dashboard/> 
          </ProtectedRoute>}/>
      </Routes>
    </>
  )
}

export default App
