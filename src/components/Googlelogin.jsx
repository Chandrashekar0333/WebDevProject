
import React from 'react'
import { GoogleLogin } from '@react-oauth/google'
import { ToastContainer,toast } from 'react-toastify'
import { useNavigate } from 'react-router-dom'
import Cookies from "js-cookie"
const Googlelogin = () => {
let navigate=useNavigate()
    let onSuccess = (credentialResponse) => {
        console.log("login success: ", credentialResponse)
        toast.success("Login successfull")
        Cookies.set("google_auth","true")
        setTimeout(()=>{
            navigate("/dashboard")
        },1000)
        
    }

    let onFailure = () => {
        console.log("login failed")
        toast.error("Login failed")
    }

    return (
        <div>
            <GoogleLogin
                onSuccess={onSuccess}
                onError={onFailure}
              
            />
            <ToastContainer/>
        </div>
    )
}

export default Googlelogin