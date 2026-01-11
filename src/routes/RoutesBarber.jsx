import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import { Schedule } from '../pages/pages/Schedule/Schedule'
import { Service } from '../pages/pages/Service/Service'
import { ErrorPage } from '../pages/ErrorPage/ErrorPage'
import { NavbarBarberia } from '../components/Navbar/NavbarBarberia'
import { Login } from '../pages/pages/Login/Login'


export const RoutesBarber = () => {
  return (
    <BrowserRouter>
    <NavbarBarberia/>
      <Routes>
      
        <Route path='/login' element={<Login/>}/>
        <Route path='/schedule' element={<Schedule/>}/>
        <Route path='/service' element={<Service/>}/>
        <Route path='*' element={<ErrorPage/>}/>
      </Routes>
    </BrowserRouter>
  )
}
