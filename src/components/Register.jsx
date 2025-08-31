
import React, { useEffect, useState } from 'react'
import { useForm } from "react-hook-form"
import cookies from "js-cookie"
import { Link, useNavigate } from "react-router-dom"
import Googlelogin from './Googlelogin'
import { ToastContainer, toast } from 'react-toastify'
import Githublogin from './Githublogin'

const Register = () => {
  const { register, handleSubmit, formState: { errors } } = useForm()
  const [users, setusers] = useState([])
  let navigate = useNavigate()

  useEffect(() => {
    let storedusers = JSON.parse(localStorage.getItem("users")) || []
    setusers(storedusers)
  }, [])

  const onSubmit = (data) => {
    const newuser = {
      firstName: data.firstName,
      lastName: data.lastName,
      age: data.age
    }
    let updatedusers = [...users, newuser]

    localStorage.setItem("users", JSON.stringify(updatedusers))
    setusers(updatedusers)

    cookies.set("email", data.email, { expires: 7 })
    cookies.set("password", data.password, { expires: 7 })

    toast.success("User registered successfully")

    setTimeout(() => {
      navigate("/login")
    }, 1000)
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-black text-white">
      <div className="bg-white border border-gray-300 rounded-lg shadow-sm p-4 md:col-span-2 lg:col-span-3 w-[400px]">
        <h1 className="font-bold text-3xl mb-6 text-black text-center"> Register</h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col w-full space-y-4">
          
          <div className="flex flex-col">
            <label className="font-semibold text-black">Firstname:</label>
            <input 
              placeholder="Enter your firstname"
              {...register("firstName", { required: "*firstname is required", maxLength:{value:15,message:"*cannot exceed more than 15 characters"},pattern:{value:/[a-zA-Z]/,message:"only alphabets are allowed"}})}
              className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"  
            /> 
            {errors.firstName && <p className="text-red-500 text-sm">{errors.firstName.message}</p>}
          </div>
         
          <div className="flex flex-col">
            <label className="font-semibold text-black">Lastname:</label>
            <input
              placeholder="Enter your lastname"
              {...register("lastName", { required: "*lastname is required", maxLength:{value:15,message:"*cannot exceed more than 15 characters"},pattern:{value:/[a-zA-Z]/,message:"only alphabets are allowed"} })}
              className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            {errors.lastName && <p className="text-red-500 text-sm">{errors.lastName.message}</p>}
          </div>

          <div className="flex flex-col">
            <label className="font-semibold text-black">Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", { required: "*email is required", pattern:{value:/^[^@]+@[^@]+\.[^@]+$/,message:"invalid email "}  })}
              className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            {errors.email && <p className="text-red-500 text-sm">{errors.email.message}</p>}
          </div>

         

          <div className="flex flex-col">
            <label className="font-semibold text-black">Password:</label>
            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", { required: "*password is required",pattern:{value:/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,message:"password should contain atleast eight characters, at least one uppercase letter, one lowercase letter and one number"}})}
              className="border border-violet-400 bg-black text-white rounded-xl p-2 focus:outline-none focus:ring-2 focus:ring-violet-500"
            />
            {errors.password && <p className="text-red-500 text-sm">{errors.password.message}</p>}
          </div>

        
          <input
            type="submit"
            value="Register"
            className="bg-violet-600 text-white px-4 py-2 rounded-xl font-bold shadow-md hover:bg-violet-800 transition cursor-pointer"
          />
        </form>

        <h3 className="mt-4 text-black text-center">
          Already Registered?{" "}
          <Link to="/login" className="text-violet-500 font-bold hover:underline">
            Login here
          </Link>
        </h3>

    
        <div className="mt-6 flex flex-col items-center space-y-3">
          <Googlelogin />
          <Githublogin />
        </div>

        <ToastContainer />
      </div>
    </div>
  )
}

export default Register
