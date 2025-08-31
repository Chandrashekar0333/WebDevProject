import React from 'react'
import cookies from "js-cookie"
import { Navigate } from 'react-router-dom'
const Protectedroute = ({children}) => {
    let email=cookies.get("email")
    let password=cookies.get("password")
    let googleauth=cookies.get("google_auth")

    if((!email || !password)&& !googleauth)
    {
        return <Navigate to="/" replace/>
    }
  return children
}

export default Protectedroute