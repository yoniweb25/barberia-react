import React from 'react'

export const Login = () => {
  return (
    <form className='d-flex flex-column justify-content-center border border-2 gap-2'>
        <h2>Formulario Login</h2>
        <div>
            <label htmlFor="">Nombre</label>
            <input type="text" />
        </div>
        <div>
            <label htmlFor="">Password</label>
            <input type="text" />
        </div>
    </form>
  )
}
