
import React from 'react'
import { googleLogout } from '@react-oauth/google'
import { toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import Cookies from 'js-cookie'
const Googlelogout = () => {
let navigate=useNavigate()
    let onLogout = () => {
        googleLogout();
         navigate("/login",{replace:true})
       toast.success("logout successfull")
        Cookies.remove("email")
        Cookies.remove("password")
        Cookies.remove("google_auth")
      
    }

    return (
        <div>
            <button className=' placeholder:p-2 w-auto p-2 rounded-2xl border bg-violet-500 font-bold' onClick={onLogout}>Logout</button>
        </div>
    )
}

export default Googlelogout